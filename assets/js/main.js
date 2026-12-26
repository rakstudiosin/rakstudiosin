const nav=document.querySelector('.main-nav');
document.querySelector('.menu-btn')?.addEventListener('click',()=>nav?.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));
  document.querySelectorAll('#photos .photo').forEach(p=>{
    const show=b.dataset.f==='all'||p.dataset.category===b.dataset.f;
    p.style.display=show?'':'none';
  });
  const c=document.querySelector('#photos');
  if(c){c.scrollLeft=0;c.scrollTo({left:0,behavior:'auto'});}
}));
const pkg=document.getElementById('pkg'),hours=document.getElementById('hours'),gown=document.getElementById('gown'),totalEl=document.getElementById('total');
if(pkg&&hours&&gown&&totalEl){
  const total=()=>{const v=+pkg.value+(Math.max(0,+hours.value||0)*1500)+(gown.checked?2000:0);totalEl.textContent='\u20B9'+v.toLocaleString('en-IN')};
  [pkg,hours,gown].forEach(el=>el.addEventListener('input',total));total();
}
const due=document.getElementById('due'),calcDue=document.getElementById('calcDue'),dueOut=document.getElementById('dueOut');
if(due&&calcDue&&dueOut){calcDue.addEventListener('click',()=>{if(!due.value)return;const d=new Date(due.value);const start=new Date(d-84*864e5),end=new Date(d-56*864e5);dueOut.textContent=`Suggested maternity shoot window: ${start.toDateString()} to ${end.toDateString()} (about 28\u201332 weeks).`;});}
const enquiry=document.getElementById('enquiry');
if(enquiry){enquiry.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const all=JSON.parse(localStorage.getItem('rakEnquiries')||'[]');all.push({...data,at:new Date().toISOString()});localStorage.setItem('rakEnquiries',JSON.stringify(all));location.href=`https://wa.me/919791747531?text=${encodeURIComponent('Hi Rak Studios, I am '+data.name+'. Enquiry: '+data.type+'. '+data.msg)}`;});}
setInterval(()=>{const c=document.querySelector('.carousel');if(c&&!c.matches(':hover')){if(c.scrollLeft+c.clientWidth>=c.scrollWidth-10){c.scrollTo({left:0,behavior:'smooth'})}else{c.scrollBy({left:c.clientWidth/3,behavior:'smooth'})}}},3500);
