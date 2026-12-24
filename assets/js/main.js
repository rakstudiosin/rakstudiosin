document.querySelector('.menu-btn')?.addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.photo').forEach(p=>p.style.display=(b.dataset.f==='all'||p.dataset.category===b.dataset.f)?'':'none')});
const total=()=>{const v=+pkg.value+(Math.max(0,+hours.value||0)*1500)+(gown.checked?2000:0);document.getElementById('total').textContent='₹'+v.toLocaleString('en-IN')};['pkg','hours','gown'].forEach(id=>document.getElementById(id).oninput=total);total();
calcDue.onclick=()=>{if(!due.value)return;const d=new Date(due.value);const start=new Date(d-84*864e5),end=new Date(d-56*864e5);dueOut.textContent=`Suggested maternity shoot window: ${start.toDateString()} to ${end.toDateString()} (about 28–32 weeks).`};
enquiry.onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const all=JSON.parse(localStorage.getItem('rakEnquiries')||'[]');all.push({...data,at:new Date().toISOString()});localStorage.setItem('rakEnquiries',JSON.stringify(all));location.href=`https://wa.me/919791747531?text=${encodeURIComponent('Hi Rak Studios, I am '+data.name+'. Enquiry: '+data.type+'. '+data.msg)}`};

setInterval(()=>{const c=document.querySelector('.carousel');if(c&&!c.matches(':hover'))c.scrollBy({left:280,behavior:'smooth'})},3500);
