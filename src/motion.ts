import { gsap } from 'gsap';
const phone=document.querySelector<HTMLButtonElement>('#phone')!;
const motion=document.querySelector<HTMLButtonElement>('#motion')!;
const layers=Array.from(phone.querySelectorAll('img')).slice(1);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=false, compact=false;
const offsets=[-12,-5,5,14];
const enabled=()=>!paused&&!reduced.matches;
function arrange(){
 gsap.to(layers,{yPercent:(i:number)=>compact?offsets[i]:0,duration:enabled()?.72:0,ease:'power3.inOut',overwrite:'auto'});
 phone.setAttribute('aria-pressed',String(compact));
}
phone.onclick=()=>{compact=!compact;arrange()};
const float=gsap.to(phone,{y:-9,repeat:-1,yoyo:true,duration:2.8,ease:'sine.inOut',paused:true});
function sync(){
 motion.hidden=reduced.matches;
 motion.textContent=paused?'Retomar animações':'Pausar animações';
 float.paused(!enabled());
 if(!enabled()){
   float.progress(0);
   gsap.getTweensOf('.assembly g,.card,.logos div,.timeline li,.dual .panel').forEach(t=>t.progress(1));
   gsap.set('.assembly g,.card,.logos div,.timeline li,.dual .panel',{clearProps:'opacity'});
   gsap.set(layers,{x:0,overwrite:true});
   arrange();
 }
 document.documentElement.style.scrollBehavior=enabled()?'smooth':'auto';
}
motion.onclick=()=>{paused=!paused;sync()};
reduced.addEventListener('change',sync);
sync();
phone.onpointermove=e=>{
 if(!enabled()||e.pointerType!=='mouse')return;
 const r=phone.getBoundingClientRect();
 gsap.to(layers,{x:(i:number)=>((e.clientX-r.left)/r.width-.5)*(i+1)*5,duration:.4,overwrite:'auto'});
};
phone.onpointerleave=()=>gsap.to(layers,{x:0,duration:enabled()?.45:0,overwrite:'auto'});
if(enabled()){
 gsap.from(layers,{yPercent:(i:number)=>offsets[i],duration:1.15,ease:'power3.out'});
}
// Observe each element independently, including cards stacked on narrow screens.
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
   if(!entry.isIntersecting || entry.intersectionRatio < .32) continue;
   const item=entry.target;
   observer.unobserve(item);
   if(!enabled()) continue;
   const pieces=item.querySelectorAll('g');
   if(pieces.length){
     const steps=!!item.closest('aside');
     gsap.fromTo(pieces,{
       y:steps?36:(i:number)=>i===0?12:-38,
       x:(i:number)=>steps?(i%2?14:-14):0,
       opacity:0},{x:0,y:0,opacity:1,duration:.65,stagger:steps?.13:.1,ease:'power3.out',
       clearProps:'transform,opacity'
     });
   }else{
     gsap.fromTo(item,{opacity:.25,y:22},{opacity:1,y:0,duration:.58,ease:'power2.out',clearProps:'transform,opacity'});
   }
 }
},{threshold:.32});
document.querySelectorAll('.card,.logos div,.timeline li,.dual .panel,.assembly').forEach(item=>{
 if(enabled()) {
   const pieces=item.querySelectorAll('g');
   if(pieces.length) gsap.set(pieces,{opacity:0});
   else gsap.set(item,{opacity:.25});
 }
 observer.observe(item);
});
const links=Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a'));
function highlight(){
 const current=links.filter(a=>document.querySelector(a.hash)!.getBoundingClientRect().top<innerHeight*.35).pop();
 links.forEach(a=>a.classList.toggle('active',a===current));
}
highlight();
addEventListener('scroll',highlight,{passive:true});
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
}
filters.forEach(btn=>btn.onclick=()=>{filters.forEach(item=>item.setAttribute('aria-pressed',String(item===btn)));filter()});
search.oninput=filter;
