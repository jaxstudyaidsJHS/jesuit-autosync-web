/* RC6: candidate-only region discovery. Never writes scoreboard state. */
(function(root){'use strict';
const modes={auto:'Automatic (both passes)',led:'Full LED / video display',segment:'Traditional digital display',hybrid:'Hybrid display',custom:'Custom / manual'};
function mode(v){return Object.hasOwn(modes,v)?v:'auto';}
function passes(v){return ({auto:['original','bright'],led:['original'],segment:['bright'],hybrid:['original','bright'],custom:[]})[mode(v)];}
function overlap(a,b){const w=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),h=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));return w*h/Math.max(1e-10,a.w*a.h+b.w*b.h-w*h);}
function classify(text){const s=String(text||'').trim().replace(/\s+/g,'');if(/^\d{1,3}:\d{2}$/.test(s)&&Number(s.split(':')[1])<60)return 'clock';if(/^\d{1,3}$/.test(s))return 'number';return null;}
function candidates(words,W,H,method){if(!(W>0&&H>0))return [];const out=[];for(const word of words||[]){const text=String(word.text||'').trim(),kind=classify(text),b=word.bbox,confidence=Number(word.confidence);if(!kind||!b||!Number.isFinite(confidence)||confidence<30||![b.x0,b.y0,b.x1,b.y1].every(Number.isFinite))continue;if(b.x0<0||b.y0<0||b.x1>W||b.y1>H||b.x1<=b.x0||b.y1<=b.y0)continue;const px=Math.max(1,Math.round((b.y1-b.y0)*.12));const x=Math.max(0,b.x0-px),y=Math.max(0,b.y0-px),right=Math.min(W,b.x1+px),bottom=Math.min(H,b.y1+px);out.push({text,kind,confidence,method,region:{x:x/W,y:y/H,w:(right-x)/W,h:(bottom-y)/H}});}return out;}
function merge(list){const out=[];for(const c of [...list].sort((a,b)=>b.confidence-a.confidence)){const hit=out.find(o=>overlap(o.region,c.region)>.45);if(hit){if(hit.text!==c.text)hit.conflict=true;continue;}out.push({...c});}return out.slice(0,40);}
function rank(list,field){const clock=field==='clock';return [...list].sort((a,b)=>(Number(b.kind===(clock?'clock':'number'))-Number(a.kind===(clock?'clock':'number')))||Number(!!a.conflict)-Number(!!b.conflict)||b.confidence-a.confidence);}
function brightPixels(data,threshold=116,contrast=120){for(let i=0;i<data.length;i+=4){const lum=Math.max(data[i],data[i+1],data[i+2]),v=Math.max(0,Math.min(255,(lum-128)*contrast/100+128))>threshold?0:255;data[i]=data[i+1]=data[i+2]=v;}return data;}
const api={modes,mode,passes,overlap,classify,candidates,merge,rank,brightPixels};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.JesuitUniversal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
