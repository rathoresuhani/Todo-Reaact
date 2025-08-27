export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-semibold tracking-tight">
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            TaskFlow
          </span>
        </div>
        <div className="text-sm text-gray-500">React + MySQL</div>
      </div>
    </header>
  )
}