export function Navbar() {
  return (
    <header className="border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="opacity-90">
            <circle cx="12" cy="12" r="10" />
            <path d="M6 12h12M12 6v12" stroke="#0b1220" strokeWidth="2" />
          </svg>
          <span className="font-semibold">SEOGIANT</span>
        </div>
        <nav className="flex gap-4 text-sm">
          <a href="/" className="hover:underline">Home</a>
          <a href="/dashboard" className="hover:underline">Dashboard</a>
          <a href="/api/health" className="hover:underline">Health</a>
        </nav>
      </div>
    </header>
  )
}
