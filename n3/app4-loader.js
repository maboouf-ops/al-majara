/* app4 assets restore one classic script without changing its closure scope. */
(function(){
const p=window.__majaraApp4;delete window.__majaraApp4;
const code=new TextDecoder().decode(fflate.gunzipSync(Uint8Array.from(atob(p.join('')),c=>c.charCodeAt(0))));
const node=document.createElement('script');node.text=code;document.head.appendChild(node);node.remove();
})();
