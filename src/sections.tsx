import {useLayoutEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Video,Ring} from './top'
gsap.registerPlugin(ScrollTrigger)

export const wrap='max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16'
const img=(s:string)=>`https://picsum.photos/seed/${s}/1200/900`
const Eyebrow=({t}:{t:string})=><p className="flex items-center gap-3 text-xs text-muted uppercase tracking-[0.3em]"><span className="w-8 h-px bg-stroke"/>{t}</p>
const Header=({eye,a,b,sub}:{eye:string;a:string;b:string;sub:string})=>
  <motion.header initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-100px'}} transition={{duration:1,ease:[.25,.1,.25,1]}} className="flex items-end justify-between gap-6 mb-10">
    <div><Eyebrow t={eye}/><h2 className="text-4xl md:text-6xl my-4">{a} <em className="font-display">{b}</em></h2><p className="text-muted text-sm md:text-base">{sub}</p></div>
    <div className="hidden md:inline-flex"><Ring>View all {eye==='Journal'?'':'work '}→</Ring></div>
  </motion.header>

export function Works(){
  const cards=['Automotive Motion','Urban Architecture','Human Perspective','Brand Identity']
  return <section id="work" className="bg-bg py-12 md:py-16"><div className={wrap}>
    <Header eye="Selected Work" a="Featured" b="projects" sub="A selection of projects I've worked on, from concept to launch."/>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">{cards.map((t,i)=>
      <article key={t} tabIndex={0} className={'group relative overflow-hidden rounded-3xl border border-stroke bg-surface aspect-[4/3] md:aspect-auto md:h-[420px] '+(i===0||i===3?'md:col-span-7':'md:col-span-5')}>
        <img src={img(t[0]+i)} alt={t} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
        <div className="absolute inset-0 opacity-20 mix-blend-multiply" style={{backgroundImage:'radial-gradient(circle,#000 1px,transparent 1px)',backgroundSize:'4px 4px'}}/>
        <div className="absolute inset-0 grid place-items-center bg-bg/70 backdrop-blur-lg opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
          <span className="rounded-full p-[2px] accent-gradient animate-gradient"><span className="block rounded-full bg-white text-black px-5 py-2 text-sm">View — <em className="font-display">{t}</em></span></span>
        </div>
      </article>)}</div>
  </div></section>
}

export function Journal(){
  const posts=[['Designing with motion','4 min','Nov 18, 2026'],['The quiet power of type','6 min','Oct 02, 2026'],['Systems that feel alive','5 min','Aug 21, 2026'],['Notes on creative practice','3 min','Jun 09, 2026']]
  return <section className="bg-bg py-16 md:py-24"><div className={wrap}>
    <Header eye="Journal" a="Recent" b="thoughts" sub="Notes on design, code and the space between."/>
    <div className="space-y-4">{posts.map(([t,r,d],i)=>
      <article key={t} className="flex items-center gap-4 sm:gap-6 p-4 rounded-[40px] sm:rounded-full border border-stroke bg-surface/30 hover:bg-surface transition-colors">
        <img src={img('j'+i)} alt="" loading="lazy" className="w-16 h-16 rounded-full object-cover"/>
        <h3 className="flex-1">{t}</h3><p className="text-xs text-muted text-right sm:pr-4">{r} read<br/>{d}</p>
      </article>)}</div>
  </div></section>
}

export function Explorations(){
  const root=useRef<HTMLElement>(null),pin=useRef<HTMLDivElement>(null),[open,setOpen]=useState<number|null>(null)
  useLayoutEffect(()=>{
    const ctx=gsap.context(()=>{
      ScrollTrigger.create({trigger:root.current,start:'top top',end:'bottom bottom',pin:pin.current,pinSpacing:false})
      gsap.utils.toArray<HTMLElement>('.col').forEach((c,i)=>gsap.fromTo(c,{y:i?600:300},{y:i?-500:-250,ease:'none',scrollTrigger:{trigger:root.current,start:'top bottom',end:'bottom top',scrub:true}}))
    },root)
    return()=>ctx.revert()
  },[])
  return <section ref={root} className="relative min-h-[300vh] overflow-hidden">
    <div ref={pin} className="relative z-10 h-screen flex flex-col items-center justify-center text-center gap-5 px-6">
      <Eyebrow t="Explorations"/><h2 className="text-4xl md:text-7xl">Visual <em className="font-display">playground</em></h2>
      <p className="text-muted">Experiments, studies and side quests.</p><Ring href="https://dribbble.com">Dribbble ↗</Ring>
    </div>
    <div className="absolute inset-0 z-20 pointer-events-none max-w-[1400px] mx-auto px-6 grid grid-cols-2 gap-12 md:gap-40">
      {[0,1].map(c=><div key={c} className={'col flex flex-col justify-around '+(c?'items-start':'items-end')}>
        {[0,1,2].map(r=>{const n=r*2+c;return <button key={n} onClick={()=>setOpen(n)} aria-label={'Open exploration '+(n+1)} className="pointer-events-auto w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-stroke" style={{rotate:`${(n%3-1)*5||4}deg`}}>
          <img src={img('x'+n)} alt="" className="w-full h-full object-cover"/></button>})}
      </div>)}
    </div>
    {open!==null&&<button onClick={()=>setOpen(null)} aria-label="Close" className="fixed inset-0 z-[60] bg-bg/90 grid place-items-center p-6"><img src={img('x'+open)} alt="" className="max-h-full max-w-full rounded-3xl"/></button>}
  </section>
}

export const Stats=()=><section className="bg-bg py-16 md:py-24"><div className={wrap+' grid grid-cols-1 md:grid-cols-3 gap-10 text-center'}>
  {[['20+','Years Experience'],['95+','Projects Done'],['200%','Satisfied Clients']].map(([n,l])=><div key={l}><p className="text-6xl md:text-7xl font-display">{n}</p><p className="text-muted text-sm mt-2">{l}</p></div>)}
</div></section>

export function Contact(){
  const m=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{const t=gsap.to(m.current,{xPercent:-50,duration:40,ease:'none',repeat:-1});return()=>{t.revert()}},[])
  return <footer id="contact" className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden text-center">
    <Video className="scale-y-[-1]"/><div className="absolute inset-0 bg-black/60"/>
    <div className="relative">
      <div ref={m} className="flex w-max whitespace-nowrap text-6xl md:text-8xl font-display">{[0,1].map(i=><span key={i}>{'BUILDING THE FUTURE • '.repeat(10)}</span>)}</div>
      <div className="my-16"><Ring href="mailto:hello@michaelsmith.com">hello@michaelsmith.com</Ring></div>
      <div className={wrap+' flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted'}>
        <div className="flex gap-6">{['Twitter','LinkedIn','Dribbble','GitHub'].map(s=><a key={s} href={`https://${s.toLowerCase()}.com`} className="hover:text-text-primary">{s}</a>)}</div>
        <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>Available for projects</p>
      </div>
    </div>
  </footer>
}
