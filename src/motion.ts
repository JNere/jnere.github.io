import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const button = document.querySelector<HTMLButtonElement>('#motion')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
const logos = document.querySelector<HTMLElement>('.logos')!;
const items = Array.from(logos.children);
const details = document;
let paused = false;
let entered = false;
let context: gsap.Context | undefined;
try { paused = localStorage.getItem('portfolio-pause') === '1' } catch {}

function start(){
  document.body.classList.add('running');
  const events = new AbortController();
  const options = {signal:events.signal};
  const desktop = pointer.matches;
  const lenis = desktop ? new Lenis({lerp:.135, autoRaf:false, smoothWheel:true}) : null;
  const tick = (seconds:number) => lenis?.raf(seconds*1000);
  if(lenis){
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
  }
  const refresh = () => {lenis?.resize(); ScrollTrigger.refresh()};
  details.addEventListener('toggle', refresh, {...options,capture:true});
  const copies = items.map(item=>{
    const copy = item.cloneNode(true) as HTMLElement;
    copy.setAttribute('aria-hidden','true');
    logos.append(copy);
    return copy;
  });
  context = gsap.context(()=>{
    if(!entered && scrollY < 20 && !location.hash){
      gsap.timeline({defaults:{ease:'power3.out',duration:.8}})
        .from('.intro span',{opacity:0,y:12})
        .from('h1',{opacity:0,y:26,clipPath:'inset(0 0 85% 0)'},.09)
        .from('figure',{opacity:0,scale:.93},.19)
        .from('.intro p',{opacity:0,y:16},.26)
        .from('nav a',{opacity:0,y:9,stagger:.055},.35)
        .from('header .cta',{opacity:0,y:9},.56);
    }
    entered=true;
    gsap.fromTo('.light .wave',{scale:1.1,xPercent:-4,yPercent:-4,rotation:-3},
      {scale:1.22,xPercent:4,yPercent:7,rotation:4,opacity:.57,duration:10,ease:'sine.inOut',repeat:-1,yoyo:true});
    if(desktop) gsap.to('figure img',{y:20,ease:'none',scrollTrigger:{trigger:'header',start:'top top',end:'bottom top',scrub:.6}});
    function reveal(selector:string, distance:number){
      gsap.utils.toArray<HTMLElement>(selector).forEach((node,i)=>{
        if(node.getBoundingClientRect().top < innerHeight*.94) return;
        gsap.from(node,{opacity:0,y:distance,duration:.74,delay:desktop?(i%3)*.065:0,ease:'power3.out',
          scrollTrigger:{trigger:node,start:'top 96%',once:true}});
      })
    }
    gsap.from('.grid',{y:20,duration:.65,scrollTrigger:{trigger:'.grid',start:'top bottom',once:true}}); reveal('dl>div',16); reveal('.bio>div',20);
    reveal('blockquote',28); reveal('.contact h2',35);
    gsap.to(logos,{x:()=>-(copies[0].offsetLeft-(items[0] as HTMLElement).offsetLeft),
      duration:38,ease:'none',repeat:-1,scrollTrigger:{trigger:'.rail',start:'top bottom',end:'bottom top',toggleActions:'play pause resume pause',invalidateOnRefresh:true}});
    if(desktop) document.querySelectorAll<HTMLElement>('.grid article').forEach(card=>{
      const rx=gsap.quickTo(card,'rotationX',{duration:.45,ease:'power2.out'});
      const ry=gsap.quickTo(card,'rotationY',{duration:.45,ease:'power2.out'});
      gsap.set(card,{transformPerspective:950});
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();
        rx((.5-(e.clientY-r.top)/r.height)*6); ry(((e.clientX-r.left)/r.width-.5)*6);
      },options);
      card.addEventListener('pointerleave',()=>{rx(0);ry(0)},options);
    });
    return ()=>{
      events.abort(); gsap.ticker.remove(tick); lenis?.destroy();
      copies.forEach(copy=>copy.remove());document.body.classList.remove('running');
    };
  });
  refresh();
}
function update(){
  context?.revert();context=undefined;
  button.hidden=reduced.matches;
  button.dataset.paused=String(paused);
  button.textContent=paused?'Ativar animações':'Pausar animações';
  if(!reduced.matches && !paused) start();
}
button.addEventListener('click',()=>{
  paused=!paused;
  try{localStorage.setItem('portfolio-pause',paused?'1':'0')}catch{}
  update();
});
reduced.addEventListener('change',update);
pointer.addEventListener('change',update);
Promise.all([document.fonts.ready,...Array.from(document.images,img=>img.decode().catch(()=>{}))]).then(update);
const search=document.querySelector<HTMLInputElement>('#search')!;
const filters=document.querySelectorAll<HTMLButtonElement>('.filters button');
const clean=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function filter(){
 const category=document.querySelector('.filters [aria-pressed=true]')!.textContent;
 let visible=0;
 document.querySelectorAll<HTMLElement>('.grid article').forEach(card=>{
   card.hidden=(category!=='Todos'&&category!==card.dataset.area)||!clean(card.textContent||'').includes(clean(search.value));
   if(!card.hidden)visible++;
 });
 document.querySelector('#count')!.textContent=visible?visible+(visible===1?' projeto':' projetos'):'Nenhum projeto encontrado. Tente outra busca ou categoria.';
 ScrollTrigger.refresh();
}
filters.forEach(btn=>btn.onclick=()=>{filters.forEach(item=>item.setAttribute('aria-pressed',String(item===btn)));filter()});
search.oninput=filter;
document.addEventListener('toggle',event=>{
 if(event.target instanceof HTMLDetailsElement)event.target.querySelector('summary')!.textContent=event.target.open?'Fechar resumo':'Ver resumo';
},true);
