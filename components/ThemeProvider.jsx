'use client'
import { useEffect, useState } from 'react'

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark')

  useEffect(()=>{
    document.documentElement.classList.remove('light','dark')
    document.documentElement.classList.add(theme)
  }, [theme])

  return (
    <div className={theme}>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
        <div className="fixed top-4 right-4 z-50">
          <button onClick={()=>setTheme(theme==='dark' ? 'light' : 'dark')} className="px-3 py-2 rounded bg-white/5">Toggle</button>
        </div>
        {children}
      </div>
    </div>
  )
}
