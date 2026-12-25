const N=s=>s.replace(/\s+/g,' ').trim();window.__go3=async(Q,i)=>{const R=window.__r3={i,st:'up'};try{
await __item1(Q,i);const o=(await (await fetch(Q)).json())[i];R.it=JSON.stringify(__it).slice(0,300);
if(__it.st==='SCHEDULED'){R.st='DONE';return}
if(/^(ERR|EXC)/.test(__it.st)){for(let k=0;k<60&&!document.querySelector('ytcp-uploads-dialog #textbox');k++)await __sleep(1000);if(o.thumbUrl)o.thumb=new File([await (await fetch(o.thumbUrl)).blob()],'t.jpg',{type:'image/jpeg'});const f=await __fill(null,o);R.f=f;await __sleep(2500);await __openSched()}
const D=document.querySelector('ytcp-uploads-dialog');const tr=D.querySelector('#datepicker-trigger');
if(N(tr.textContent)!==N(o.date)){const di=()=>[...document.querySelectorAll('input')].find(x=>/\d{4}\sг/.test(x.value));if(!di()){tr.click();await __sleep(2500)}const x=di();x.focus();x.select();document.execCommand('insertText',false,o.date);x.dispatchEvent(new Event('change',{bubbles:true}));x.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));await __sleep(2000)}
const ti=[...D.querySelectorAll('input')].find(x=>/^\d\d:\d\d$/.test(x.value));
if(ti.value!==o.time){ti.click();ti.focus();await __sleep(2000);const it=[...document.querySelectorAll('tp-yt-paper-item')].filter(e=>e.textContent.trim()===o.time);const v=it.find(__vis)||it[0];v.scrollIntoView({block:'center'});await __sleep(400);v.click();await __sleep(1500)}
R.s=[tr.textContent.trim(),ti.value,D.querySelector('#done-button').textContent.trim()];
if(N(R.s[0])===N(o.date)&&R.s[1]===o.time){D.querySelector('#done-button').click();await __sleep(8000);R.fin=[...document.querySelectorAll('ytcp-dialog,tp-yt-paper-dialog')].filter(__vis).map(e=>e.textContent.replace(/\s+/g,' ').match(/Публикация видео запланирована.{0,40}/)).filter(Boolean).map(x=>x[0])[0];R.st='DONE'}else R.st='CHECK'
}catch(e){R.st='ERR '+e}};
