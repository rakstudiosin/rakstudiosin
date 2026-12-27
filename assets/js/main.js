const nav=document.querySelector('.main-nav');
document.querySelector('.menu-btn')?.addEventListener('click',()=>nav?.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
let galleryFilter='all',galleryLimit=9;
function renderGallery(){let shown=0,total=0;document.querySelectorAll('#photos .photo').forEach(p=>{const match=galleryFilter==='all'||p.dataset.category===galleryFilter;if(match)total++;const show=match&&shown<galleryLimit;if(show)shown++;p.style.display=show?'':'none';});const btn=document.getElementById('showMore');if(btn)btn.style.display=total>galleryLimit?'block':'none';}
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));galleryFilter=b.dataset.f;galleryLimit=9;renderGallery();}));
document.getElementById('showMore')?.addEventListener('click',()=>{galleryLimit+=9;renderGallery();});
renderGallery();
const due=document.getElementById('due'),calcDue=document.getElementById('calcDue'),dueOut=document.getElementById('dueOut');
if(due&&calcDue&&dueOut){calcDue.addEventListener('click',()=>{if(!due.value)return;const d=new Date(due.value);const start=new Date(d-84*864e5),end=new Date(d-56*864e5);dueOut.textContent=`Suggested maternity shoot window: ${start.toDateString()} to ${end.toDateString()} (about 28\u201332 weeks).`;});}
const enquiry=document.getElementById('enquiry');
if(enquiry){enquiry.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const lines=['Hi Rak Studios, I am '+data.name+'.','Package / shoot: '+data.type];if(data.msg)lines.push(data.msg);location.href=`https://wa.me/919791747531?text=${encodeURIComponent(lines.join('\n'))}`;});}


document.querySelectorAll('.reel-card video').forEach(v=>{v.muted=true;const p=v.play();if(p)p.catch(()=>{});});

const darkBtn=document.getElementById('darkToggle');
function setDark(on){document.body.classList.toggle('dark',on);if(darkBtn)darkBtn.textContent=on?'☀️':'🌙';try{localStorage.setItem('rak-dark',on?'1':'0')}catch(e){}}
let savedDark=null;try{savedDark=localStorage.getItem('rak-dark')}catch(e){}
setDark(savedDark!==null?savedDark==='1':window.matchMedia('(prefers-color-scheme: dark)').matches);
darkBtn?.addEventListener('click',()=>setDark(!document.body.classList.contains('dark')));
