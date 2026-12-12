let sid=null;try{sid=localStorage.getItem(KEY+"-s")}catch(e){}
const sa=sid&&byId(sid);if(sa&&sa.st==="ok"&&!isBan(sa)){requestAnimationFrame(()=>enter(sa,true))}else loginUI();
