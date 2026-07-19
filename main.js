document.querySelector('.burger')?.addEventListener('click',()=>{
  document.querySelector('nav ul').classList.toggle('open');
});
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const gal=document.querySelector('.gal.lb');
if(gal){
  const imgs=[...gal.querySelectorAll('img')];
  const ov=document.createElement('div');
  ov.className='lbx';
  ov.innerHTML='<button class="x" aria-label="Zavřít">✕</button><button class="p" aria-label="Předchozí">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="n" aria-label="Další">›</button>';
  document.body.appendChild(ov);
  const im=ov.querySelector('img'),cap=ov.querySelector('figcaption');
  let i=0;
  const show=n=>{
    i=(n+imgs.length)%imgs.length;
    im.src=imgs[i].src;
    im.alt=imgs[i].alt;
    cap.textContent=(i+1)+' / '+imgs.length;
    ov.classList.add('on');
    document.body.style.overflow='hidden';
  };
  const hide=()=>{ov.classList.remove('on');document.body.style.overflow='';};
  imgs.forEach((el,n)=>el.closest('a').addEventListener('click',()=>show(n)));
  ov.querySelector('.x').addEventListener('click',hide);
  ov.querySelector('.p').addEventListener('click',e=>{e.stopPropagation();show(i-1);});
  ov.querySelector('.n').addEventListener('click',e=>{e.stopPropagation();show(i+1);});
  ov.addEventListener('click',e=>{if(e.target===ov)hide();});
  addEventListener('keydown',e=>{
    if(!ov.classList.contains('on'))return;
    if(e.key==='Escape')hide();
    if(e.key==='ArrowLeft')show(i-1);
    if(e.key==='ArrowRight')show(i+1);
  });
}
