'use strict';
(()=>{
 const get=id=>document.getElementById(id);
 const url=new URL('./',location.href);
 if(location.protocol!=='https:'){get('secure').hidden=false;get('sharePanel').hidden=true;return;}
 get('siteLink').textContent=url.href;
 try{get('qr').appendChild(window.JesuitQR.makeSVG(url.href).svg);}catch(e){get('shareStatus').textContent='QR unavailable. Copy the link instead.';}
 const b=get('copyLink');b.disabled=false;
 b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url.href);get('shareStatus').textContent='Test link copied.';}catch(e){get('shareStatus').textContent='Select and copy the displayed link manually.';}});
})();
