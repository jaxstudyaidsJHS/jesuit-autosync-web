/* RC5: source-pixel calibration. No network or scoreboard writes. */
(function(root){'use strict';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function valid(r){return !!r&&['x','y','w','h'].every(k=>typeof r[k]==='number'&&Number.isFinite(r[k]))&&r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=1.000001&&r.y+r.h<=1.000001;}
function bounds(r,W,H,tight=true){if(!valid(r)||!(W>0&&H>0))return null;let px=tight?0:Math.min(22,Math.max(3,Math.round(r.w*W*.055))),py=tight?0:Math.min(16,Math.max(3,Math.round(r.h*H*.12)));let x=clamp(Math.floor(r.x*W+1e-7)-px,0,W-1),y=clamp(Math.floor(r.y*H+1e-7)-py,0,H-1);let right=clamp(Math.ceil((r.x+r.w)*W-1e-7)+px,x+1,W),bottom=clamp(Math.ceil((r.y+r.h)*H-1e-7)+py,y+1,H);return{x,y,w:right-x,h:bottom-y};}
function point(x,y,rect,W,H){return{x:clamp((x-rect.left)/rect.width*W,0,W),y:clamp((y-rect.top)/rect.height*H,0,H)};}
function adjust(r,W,H,dx,dy,dw,dh){let b=bounds(r,W,H);if(!b)return null;let w=clamp(b.w+dw,1,W),h=clamp(b.h+dh,1,H),x=clamp(b.x+dx,0,W-w),y=clamp(b.y+dy,0,H-h);return{x:x/W,y:y/H,w:w/W,h:h/H};}
function quality(b,field){if(!b)return {ok:false,label:'No region'};let minW=field==='clock'?32:12;return {ok:b.w>=minW&&b.h>=12,label:b.w+' × '+b.h+' source px'+(b.w<minW||b.h<12?' · TOO SMALL':b.h<28?' · low detail':' · inspect digits')};}
function focus(r,z){return{x:clamp(.5-r.x-r.w/2,-(z-1)/(2*z),(z-1)/(2*z)),y:clamp(.5-r.y-r.h/2,-(z-1)/(2*z),(z-1)/(2*z))};}
const api={valid,bounds,point,adjust,quality,focus};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.JesuitCalibration=api;
})(typeof globalThis!=='undefined'?globalThis:this);
