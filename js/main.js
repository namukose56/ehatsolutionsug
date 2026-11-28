// EHAT HOMEPAGE - LIVE FROM FIREBASE
const defaultServices = [
  {icon:"📊",title:"Bookkeeping",desc:"Daily records, clean books",price:"UGX 150k/mo"},
  {icon:"🧾",title:"Tax Filing URA",desc:"VAT, PAYE, Income Tax filing",price:"From UGX 200k"},
  {icon:"💼",title:"Payroll & Audit",desc:"Payroll, audit support",price:"On Quotation"}
];
function getLocal(){ try{return JSON.parse(localStorage.getItem('ehat_site_data'))}catch(e){return null} }
function renderSite(d){
  if(!d) return;
  let h1=document.querySelector('h1'); if(h1) h1.innerText=d.heroTitle||"Your Numbers, Our Priority";
  let sub=document.querySelector('h1 + p'); if(sub && d.heroSubtitle) sub.innerText=d.heroSubtitle;
  let grid=document.getElementById('servicesGrid');
  if(grid && d.services){
    grid.innerHTML=d.services.map(s=>`<div class="bg-white p-6 rounded-2xl shadow-sm border"><div class="text-3xl">${s.icon||'✨'}</div><h3 class="font-bold mt-2">${s.title}</h3><p class="text-sm text-slate-500">${s.desc}</p><p class="text-sky-600 font-bold mt-2">${s.price}</p></div>`).join('');
  }
}
document.addEventListener('DOMContentLoaded', ()=>{
  let local=getLocal(); if(local) renderSite(local);
  if(typeof ehatDB !== 'undefined'){
    ehatDB.on('value', snap=>{let fb=snap.val(); if(fb){localStorage.setItem('ehat_site_data',JSON.stringify(fb)); renderSite(fb);}});
  }
});
