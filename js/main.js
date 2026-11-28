// EHAT HOMEPAGE LIVE - WITH LOGO
function renderSite(d){
  if(!d) return;
  let h1=document.querySelector('h1'); if(h1) h1.innerText=d.heroTitle||"Your Numbers, Our Priority";
  let sub=document.querySelector('h1 + p'); if(sub && d.heroSubtitle) sub.innerText=d.heroSubtitle;
  if(d.logo){
    let imgs=document.querySelectorAll('header img, nav img, #siteLogo');
    if(imgs.length>0){
      imgs.forEach(im=>{ im.src=d.logo; im.style.display='block'; });
      let t=document.getElementById('siteLogoText'); if(t) t.style.display='none';
    } else {
      // Fallback: replace E circle
      document.querySelectorAll('div').forEach(div=>{
        if(div.innerText.trim()==='E' && div.className.includes('rounded-full')){
          let img=document.createElement('img'); img.src=d.logo; img.className=div.className; img.style.objectFit='cover'; div.replaceWith(img);
        }
      });
    }
  }
  let grid=document.getElementById('servicesGrid');
  if(grid && d.services){ grid.innerHTML=d.services.map(s=>`<div class="bg-white p-6 rounded-2xl shadow-sm border"><div class="text-3xl">${s.icon||'✨'}</div><h3 class="font-bold mt-2">${s.title}</h3><p class="text-sm text-slate-500">${s.desc}</p><p class="text-sky-600 font-bold mt-2">${s.price}</p></div>`).join(''); }
}
document.addEventListener('DOMContentLoaded', ()=>{
  let local=null; try{local=JSON.parse(localStorage.getItem('ehat_site_data'))}catch(e){}
  if(local) renderSite(local);
  try{
    const firebaseConfig={apiKey:"AIzaSyBtfhzjCIeyILn2NpRCQVtCJWXyB5VFyR4",authDomain:"ehatsolutionsug.firebaseapp.com",databaseURL:"https://ehatsolutionsug-default-rtdb.firebaseio.com",projectId:"ehatsolutionsug",storageBucket:"ehatsolutionsug.firebasestorage.app",messagingSenderId:"1057341470352",appId:"1:1057341470352:web:ehatsolutionsug"};
    if(!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    firebase.database().ref('ehat_site_v1').on('value', snap=>{let fb=snap.val(); if(fb){localStorage.setItem('ehat_site_data',JSON.stringify(fb)); renderSite(fb);}});
  }catch(e){}
});
