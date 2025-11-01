'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function signUp() {
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) alert(error.message)
    else alert('Check your email for confirmation link (if enabled).')
  }

  async function signIn() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) alert(error.message)
    else router.push('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white p-6">
      <div className="w-full max-w-md p-6 rounded-2xl glass border border-white/5">
        <h2 className="text-2xl font-semibold mb-4">Login / Signup</h2>
        <label className="text-sm">Email</label>
        <input className="w-full p-3 rounded mt-1 bg-white/5" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="text-sm mt-3">Password</label>
        <input type="password" className="w-full p-3 rounded mt-1 bg-white/5" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex gap-2 mt-4">
          <button onClick={signIn} className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded">Sign In</button>
          <button onClick={signUp} className="px-4 py-2 border rounded">Sign Up</button>
        </div>
      </div>
    </div>
  )
}
