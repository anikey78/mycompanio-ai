import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white p-6">
      <div className="max-w-4xl w-full text-center">
        <div className="mb-6">
          <h1 className="text-4xl md:text-6xl font-extrabold">MyCompanio</h1>
          <p className="mt-3 text-lg opacity-80">Your intelligent companion — empathy in every byte. Aniket Sharma — Founder</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-2xl font-semibold">Chat & Help</h3>
            <p className="mt-2 opacity-80">AI chat, notes, and personal growth tools — coming soon.</p>
            <div className="mt-4"><Link href="/login"><a className="px-4 py-2 rounded bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-medium">Login / Signup</a></Link></div>
          </div>
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-2xl font-semibold">Founder</h3>
            <p className="mt-2 opacity-80">Aniket Sharma — Founder. Verified creator of MyCompanio.</p>
            <div className="mt-4"><Link href="/dashboard"><a className="px-4 py-2 rounded border border-white/10">Open Dashboard (demo)</a></Link></div>
          </div>
        </div>

        <footer className="mt-12 opacity-70 text-sm">Built with ❤ — MyCompanio</footer>
      </div>
    </main>
  )
}
