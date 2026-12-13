import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion } from 'motion/react'
import './style.css'

const profile = { name: 'ArctiCat14', email: 'arcticat14@gmail.com' }
const github = 'https://github.com/' + profile.name

function App() {
  const [failed, setFailed] = useState(false)
  const [message, setMessage] = useState('')
  const timer = useRef<number>(0)
  const address = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('已复制')
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setMessage('请手动复制')
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(''), 2000)
  }

  return <main className="relative grid min-h-svh place-items-center overflow-hidden px-5 py-14 text-white">

    <motion.div initial={reduced ? false : {opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.55}}
      className="relative flex w-full max-w-[680px] flex-col items-center gap-10 md:flex-row md:justify-center md:gap-16">
      <div className="portrait">
        {failed ? <span>A</span> : <img src={github + '.png?size=512'} alt={profile.name} onError={() => setFailed(true)}/>}
      </div>
      <section className="w-full max-w-[356px]">
        <h1 className="text-center md:text-left">{profile.name}</h1>
        <a className="contact" href={github} target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.58.1.79-.25.79-.56v-2.15c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/></svg>
          <span><small>GitHub</small>{profile.name}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>
        </a>
        <button className="contact" onClick={copyEmail} title="复制邮箱">
          <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>
          <span><small aria-live="polite">{message || 'Email'}</small><span ref={address} className="select-text">{profile.email}</span></span>
          <svg aria-hidden="true" viewBox="0 0 24 24">{message === '已复制' ? <path d="m4 12 5 5L20 6"/> : <><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></>}</svg>
        </button>
      </section>
    </motion.div>
  </main>
}

createRoot(document.getElementById('root')!).render(<App/>)

