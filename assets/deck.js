(function(){
  const sections=[...document.querySelectorAll('section.slide')];
  const dotsWrap=document.querySelector('.dots');
  const secLabel=(dotsWrap&&dotsWrap.dataset.sectionLabel)||'Section';
  let current=0;
  sections.forEach((s,i)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label',secLabel+' '+(i+1));
    b.addEventListener('click',()=>go(i));
    dotsWrap.appendChild(b);
  });
  const dots=[...dotsWrap.children];
  function setActive(i){current=i;dots.forEach((d,j)=>d.classList.toggle('active',j===i));}
  function go(i){i=Math.max(0,Math.min(sections.length-1,i));sections[i].scrollIntoView({behavior:'smooth'});setActive(i);}
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const i=sections.indexOf(e.target);if(i>=0)setActive(i);}});},{threshold:.6});
  sections.forEach(s=>io.observe(s));
  const NEXT=new Set(['PageDown','ArrowDown','ArrowRight']);
  const PREV=new Set(['PageUp','ArrowUp','ArrowLeft']);
  addEventListener('keydown',e=>{
    if(e.code==='Space'){e.preventDefault();go(current+(e.shiftKey?-1:1));return;}
    if(NEXT.has(e.key)){e.preventDefault();go(current+1);return;}
    if(PREV.has(e.key)){e.preventDefault();go(current-1);return;}
    if(e.key==='Home'){e.preventDefault();go(0);return;}
    if(e.key==='End'){e.preventDefault();go(sections.length-1);return;}
  },{passive:false});
  setActive(0);
})();