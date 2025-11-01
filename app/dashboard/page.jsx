import Link from 'next/link'

export default function Dashboard() {
  return (
    <main className="min-h-screen p-6 bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold">MyCompanio Dashboard</h1><div className="text-sm opacity-70">Aniket Sharma — Founder</div></div>
          <nav className="flex items-center gap-3"><Link href="/"><a className="opacity-80">Home</a></Link><Link href="/login"><a className="opacity-80">Login</a></Link></nav>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg glass">Welcome to your dashboard. Modules will appear here.</div>
          <div className="p-4 rounded-lg glass">E2EE Chat — placeholder</div>
          <div className="p-4 rounded-lg glass">Admin Tools — placeholder</div>
        </section>
      </div>
    </main>
  )
}
