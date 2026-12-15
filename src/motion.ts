import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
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
for(const selector of ['.card','.logos div','.timeline li','.dual .panel']){
 const items=gsap.utils.toArray<HTMLElement>(selector);
 if(items.length)ScrollTrigger.create({trigger:items[0],start:'top 94%',once:true,onEnter(){
 if(enabled())gsap.from(items,{opacity:.35,y:16,stagger:.045,duration:.5,clearProps:'transform,opacity'});
 }});
}
const links=Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a'));
function highlight(){
 const current=links.filter(a=>document.querySelector(a.hash)!.getBoundingClientRect().top<innerHeight*.35).pop();
 links.forEach(a=>a.classList.toggle('active',a===current));
}
highlight();
addEventListener('scroll',highlight,{passive:true});
document.addEventListener('toggle',()=>ScrollTrigger.refresh(),true);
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
