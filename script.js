const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();
const topButton=document.querySelector('.to-top');window.addEventListener('scroll',()=>{topButton.style.display=window.scrollY>500?'block':'none';});topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
