import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {useLocation,useNavigate} from 'react-router-dom'
import gsap from 'gsap'
import Hls from 'hls.js'

export function Loading({onComplete}:{onComplete:()=>void}){
  const [n,setN]=useState(0)
  const done=useRef(onComplete);done.current=onComplete
  useEffect(()=>{
    let id=0,t=0;const start=performance.now()
    const tick=(now:number)=>{const p=Math.min(Math.max((now-start)/2700,0),1);setN(Math.floor(p*100))
      if(p<1)id=requestAnimationFrame(tick);else t=window.setTimeout(()=>done.current(),400)}
    id=requestAnimationFrame(tick)
    return()=>{cancelAnimationFrame(id);clearTimeout(t)}
  },[])
  const words=['Design','Create','Inspire'],word=words[Math.floor(n*27/900)%3]
  return <div className="fixed inset-0 z-[9999] bg-bg">
    <motion.p initial={{y:-20,opacity:0}} animate={{y:0,opacity:1}} className="absolute top-6 left-6 text-xs text-muted uppercase tracking-[0.3em]">Portfolio</motion.p>
    <div className="absolute inset-0 grid place-items-center"><AnimatePresence mode="wait">
      <motion.span key={word} initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-20,opacity:0}} transition={{duration:.3}} className="text-4xl md:text-6xl lg:text-7xl font-display text-text-primary/80">{word}</motion.span>
    </AnimatePresence></div>
    <p className="absolute bottom-6 right-6 text-6xl md:text-8xl lg:text-9xl font-display tabular-nums">{String(n).padStart(3,'0')}</p>
    <div className="absolute bottom-0 inset-x-0 h-[3px] bg-stroke/50"><div className="h-full accent-gradient origin-left" style={{transform:`scaleX(${n/100})`,boxShadow:'0 0 8px rgba(137,170,204,.35)'}}/></div>
  </div>
}

export function Video({className=''}){
  const ref=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
    const v=ref.current!,src='https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8'
    if(Hls.isSupported()){const h=new Hls();h.loadSource(src);h.attachMedia(v);return()=>h.destroy()}
    if(v.canPlayType('application/vnd.apple.mpegurl'))v.src=src
  },[])
  return <video ref={ref} autoPlay muted loop playsInline className={'absolute left-1/2 top-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 '+className}/>
}

export const Ring=({children,onClick,href,className=''}:{children:React.ReactNode;onClick?:()=>void;href?:string;className?:string})=>{
  const Tag:any=href?'a':'button'
  return <Tag href={href} onClick={onClick} className="group relative inline-flex rounded-full hover:scale-105 transition-transform">
    <span className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient opacity-0 group-hover:opacity-100 transition-opacity"/>
    <span className={'relative rounded-full px-7 py-3.5 text-sm border-2 border-stroke bg-bg group-hover:border-transparent '+className}>{children}</span>
  </Tag>
}
export const scrollTo=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'})

export function Navbar(){
  const [y,setY]=useState(0),[active,setActive]=useState('Home')
  const nav=useNavigate(),{pathname}=useLocation()
  useEffect(()=>{const f=()=>setY(scrollY);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
  const go=(id:string)=>{if(pathname!=='/'){nav('/');setTimeout(()=>scrollTo(id),600)}else scrollTo(id)}
  const click=(l:string)=>{setActive(l);if(l==='Resume'){nav('/resume');window.scrollTo(0,0)}else go(l.toLowerCase())}
  const link='text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 '
  const div=<span className="hidden sm:block w-px h-5 bg-stroke mx-1"/>
  return <nav className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
    <div className={'inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface p-2 '+(y>100?'shadow-md shadow-black/10':'')}>
      <button onClick={()=>click('Home')} aria-label="Home" className="group w-9 h-9 rounded-full p-[2px] accent-gradient hover:scale-110 hover:[background:linear-gradient(270deg,#89AACC,#4E85BF)] transition-transform">
        <span className="grid place-items-center w-full h-full rounded-full bg-bg font-display text-[13px]">JA</span></button>
      {div}
      {['Home','Work','Resume'].map(l=><button key={l} onClick={()=>click(l)} className={link+(active===l?'bg-stroke/50':'text-muted hover:text-text-primary hover:bg-stroke/50')}>{l}</button>)}
      {div}
      <button onClick={()=>go('contact')} className="group relative rounded-full">
        <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100"/>
        <span className={link+'relative block bg-surface backdrop-blur-md'}>Say hi ↗</span></button>
    </div>
  </nav>
}

export function Hero({ready}:{ready:boolean}){
  const ref=useRef<HTMLElement>(null),[i,setI]=useState(0)
  const roles=['Creative','Fullstack','Founder','Scholar']
  useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%4),2000);return()=>clearInterval(t)},[])
  useLayoutEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.set('.name-reveal,.blur-in',{opacity:0})
      if(!ready)return
      gsap.timeline({defaults:{ease:'power3.out'}})
        .fromTo('.name-reveal',{opacity:0,y:50},{opacity:1,y:0,duration:1.2},.1)
        .fromTo('.blur-in',{opacity:0,filter:'blur(10px)',y:20},{opacity:1,filter:'blur(0px)',y:0,duration:1,stagger:.1},.3)
    },ref)
    return()=>ctx.revert()
  },[ready])
  return <section id="home" ref={ref} className="relative h-screen min-h-[640px] overflow-hidden flex items-center justify-center text-center px-6">
    <Video/><div className="absolute inset-0 bg-black/20"/><div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-bg to-transparent"/>
    <div className="relative z-10 flex flex-col items-center">
      <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">COLLECTION '26</p>
      <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] tracking-tight mb-6">Michael Smith</h1>
      <p className="blur-in mb-4">A <span key={i} className="font-display inline-block animate-role-fade-in">{roles[i]}</span> lives in Chicago.</p>
      <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12">Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.</p>
      <div className="blur-in inline-flex flex-wrap justify-center gap-4">
        <Ring onClick={()=>scrollTo('work')} className="!bg-text-primary text-bg group-hover:!bg-bg group-hover:text-text-primary">See Works</Ring>
        <Ring onClick={()=>scrollTo('contact')}>Reach out...</Ring>
      </div>
    </div>
    <div className="absolute bottom-6 flex flex-col items-center gap-2 text-xs text-muted uppercase tracking-[0.2em]">SCROLL<span className="w-px h-10 bg-stroke overflow-hidden"><span className="block w-full h-1/2 accent-gradient animate-scroll-down"/></span></div>
  </section>
}
