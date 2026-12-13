import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,useLocation,Link} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
import {Loading,Navbar,Hero} from './top'
import {Works,Journal,Explorations,Stats,Contact,wrap} from './sections'
import './index.css'

function App(){
  const [loading,setLoading]=useState(true)
  const loc=useLocation()
  return <>
    {loading&&<Loading onComplete={()=>setLoading(false)}/>}
    <Navbar/>
    <AnimatePresence mode="wait">
      <motion.main key={loc.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <Routes location={loc}>
          <Route path="/" element={<><Hero ready={!loading}/><Works/><Journal/><Explorations/><Stats/><Contact/></>}/>
          <Route path="*" element={<section className={wrap+' min-h-screen pt-40'}><h1 className="text-6xl font-display">Resume</h1><p className="text-muted my-6">Add your experience here.</p><Link to="/">← Back home</Link></section>}/>
        </Routes>
      </motion.main>
    </AnimatePresence>
  </>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><App/></BrowserRouter></React.StrictMode>)
