const menu=document.getElementById('menu'),nav=document.getElementById('nav');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const list=document.getElementById('tjsl');
document.querySelectorAll('.sort button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.sort button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const v=b.dataset.s==='v';
  [...list.children].sort((a,c)=>v?c.dataset.v-a.dataset.v:a.dataset.i-c.dataset.i).forEach(li=>list.append(li));
});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll('a[href^="#"]').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>spy.observe(s));
