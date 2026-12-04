// Captura CDP de una consulta real de la interfaz. No guarda cookies ni credenciales.
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('AA6_T03');
const runtime = path.join(root, '.runtime');
const creds = JSON.parse(await fs.readFile(path.join(runtime, 'session.json'), 'utf8'));
const pages = await (await fetch('http://127.0.0.1:9223/json/list')).json();
const target = pages.find(p => p.type === 'page' && p.url === 'about:blank') ?? pages.find(p => p.type === 'page');
if (!target) throw new Error('No hay pestaña de Chrome para CDP');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, {once:true}); ws.addEventListener('error', reject, {once:true}); });
let nextId=0;
const pending=new Map();
const listeners=new Map();
ws.addEventListener('message', e=>{
  const m=JSON.parse(e.data);
  if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(new Error(m.error.message)):p.resolve(m.result);}return;}
  for(const fn of listeners.get(m.method)??[])fn(m.params);
});
function cmd(method,params={}){return new Promise((resolve,reject)=>{const id=++nextId;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});}
function on(method,fn){const arr=listeners.get(method)??[];arr.push(fn);listeners.set(method,arr);}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function evalJs(expression){const r=await cmd('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;}
await Promise.all([cmd('Page.enable'),cmd('Runtime.enable'),cmd('Network.enable',{maxTotalBufferSize:10000000,maxResourceBufferSize:3000000})]);
await cmd('Page.navigate',{url:'http://127.0.0.1:5173/'});
await pause(1600);
const login=await evalJs(`(async()=>{const c=await fetch('/api/auth/csrf/',{credentials:'same-origin'});const t=(await c.json()).csrfToken;const r=await fetch('/api/auth/login/',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-CSRFToken':t},body:JSON.stringify({username:${JSON.stringify(creds.username)},password:${JSON.stringify(creds.password)}})});return {status:r.status,ok:r.ok};})()`);
if(!login.ok)throw Error('No se pudo iniciar sesión de prueba: '+login.status);
await cmd('Page.reload',{ignoreCache:true});
await pause(1700);
const dom=await evalJs(`({input:!!document.querySelector('input[name="search"]'),select:!!document.querySelector('select[name="category"]'),title:document.title})`);
if(!dom.input||!dom.select)throw Error('No se encontraron los filtros de inventario');

const requests=new Map();
let resolveTarget;
const completed=new Promise(r=>resolveTarget=r);
on('Network.requestWillBeSent',p=>{if(p.type==='Fetch'||p.type==='XHR')requests.set(p.requestId,{request:p.request,documentURL:p.documentURL,initiator:p.initiator,start:p.timestamp,type:p.type});});
on('Network.responseReceived',p=>{const entry=requests.get(p.requestId);if(entry)entry.response=p.response;});
on('Network.loadingFinished',p=>{const entry=requests.get(p.requestId);if(!entry?.response)return;entry.finish=p.timestamp;entry.encodedDataLength=p.encodedDataLength;const u=new URL(entry.request.url);if(u.pathname==='/api/assets/'&&u.searchParams.get('search')==='ficticio'&&u.searchParams.get('category')==='portatil')resolveTarget({id:p.requestId,entry});});
await evalJs(`(()=>{const q=document.querySelector('input[name="search"]');const c=document.querySelector('select[name="category"]');q.value='ficticio';c.value='portatil';q.closest('form').requestSubmit();return true;})()`);
const {id,entry}=await Promise.race([completed,pause(12000).then(()=>{throw Error('No se observó la solicitud filtrada')})]);
await pause(400);
const bodyResult=await cmd('Network.getResponseBody',{requestId:id});
const response=JSON.parse(bodyResult.base64Encoded?Buffer.from(bodyResult.body,'base64').toString('utf8'):bodyResult.body);
const allowedRequest=['accept','content-type','referer','sec-fetch-mode','sec-fetch-site'];
const allowedResponse=['content-type','content-length','cache-control','vary','x-frame-options','x-content-type-options','referrer-policy','cross-origin-opener-policy'];
const pick=(headers,allowed)=>Object.fromEntries(Object.entries(headers??{}).filter(([k])=>allowed.includes(k.toLowerCase())));
const timing=entry.response.timing??{};
const totalMs=Math.round((entry.finish-entry.start)*1000*100)/100;
const requestDoc={url:entry.request.url,method:entry.request.method,query:Object.fromEntries(new URL(entry.request.url).searchParams),headers:pick(entry.request.headers,allowedRequest),body:null,body_note:'GET sin cuerpo',origin:entry.documentURL,initiator:{type:entry.initiator?.type,stack:(entry.initiator?.stack?.callFrames??[]).slice(0,3).map(x=>({functionName:x.functionName,url:x.url,lineNumber:x.lineNumber+1,columnNumber:x.columnNumber+1}))}};
const responseDoc={status:entry.response.status,statusText:entry.response.statusText,mimeType:entry.response.mimeType,headers:pick(entry.response.headers,allowedResponse),body:response};
const metricDoc={metric:'Duración total observada por CDP entre Network.requestWillBeSent y Network.loadingFinished',unit:'ms',totalMs,receiveHeadersEndMs:timing.receiveHeadersEnd??null,encodedDataLength:entry.encodedDataLength,conditions:'Chrome local, Vite 127.0.0.1:5173, proxy a Django 127.0.0.1:8000, PostgreSQL aislado 127.0.0.1:55432; una medición, sin calentamiento controlado ni repetición estadística.'};
await fs.mkdir(path.join(root,'datos'),{recursive:true});
await fs.mkdir(path.join(root,'evidencias'),{recursive:true});
await Promise.all([
 fs.writeFile(path.join(root,'datos','solicitud_http.json'),JSON.stringify(requestDoc,null,2)+'\n'),
 fs.writeFile(path.join(root,'datos','respuesta_http.json'),JSON.stringify(responseDoc,null,2)+'\n'),
 fs.writeFile(path.join(root,'datos','medicion_tiempos.json'),JSON.stringify(metricDoc,null,2)+'\n'),
]);
const shot=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
await fs.writeFile(path.join(root,'evidencias','interfaz_consulta_cdp.png'),Buffer.from(shot.data,'base64'));
console.log(JSON.stringify({url:requestDoc.url,status:responseDoc.status,totalMs,count:response.count??null,results:response.results?.length??null,initiator:requestDoc.initiator.type}));
ws.close();
