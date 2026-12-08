(function(){
if(!window.__elHook){window.__elHook=1;window.__caps=[];const of=window.fetch;
window.fetch=async function(u,o){const r=await of.apply(this,arguments);try{const url=(typeof u==='string'?u:u.url)||'';if(o&&o.method==='POST'&&/text-to-dialogue|text-to-speech/.test(url)&&/stream/.test(url)){const c=r.clone();c.blob().then(b=>window.__caps.push(b));}}catch(e){}return r};}
window.__sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.__gen=async function(text){const ed=document.querySelector('.tiptap').editor;
 ed.commands.setContent({type:'doc',content:[{type:'dialogueNode',attrs:{type:'div',id:crypto.randomUUID(),voiceId:'C1Jbh3J5Tp1r1TyKaVSY'},content:[{type:'text',text}]}]});
 await __sleep(800);const n=__caps.length;const b=[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Generate speech');b.click();
 for(let i=0;i<240;i++){await __sleep(1000);if(__caps.length>n)return __caps[__caps.length-1];}throw 'timeout'};
window.__runQ=async function(Q){window.__res={};window.__err=[];for(const [id,t] of Q){try{__res[id]=await __gen(t);await __sleep(1500);}catch(e){__err.push(id+':'+e)}}window.__qdone=1};
window.__bundle=async function(name){const ids=Object.keys(__res);const bufs=await Promise.all(ids.map(k=>__res[k].arrayBuffer()));const hdr=new TextEncoder().encode(JSON.stringify(ids.map((k,i)=>[k,bufs[i].byteLength])));const h=new Uint8Array(4);new DataView(h.buffer).setUint32(0,hdr.length,true);const blob=new Blob([h,hdr,...bufs]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);HTMLAnchorElement.prototype.click.call(a);return [ids.length,blob.size]};
})();
