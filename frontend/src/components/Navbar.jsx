import { Bell, Search, LogIn, UserPlus, Command, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [searchFocused, setSearchFocused] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setUser(null)
    navigate('/login')
  }

  return (
    <header className="h-16 bg-dark-800/60 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <div className={`relative transition-all duration-300 ${searchFocused ? 'w-96' : 'w-80'}`}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search projects, tasks, people..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full pl-9 pr-12 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 focus:bg-white/[0.07] transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-slate-400">
            <kbd className="px-1.5 py-0.5 text-[10px] bg-white/5 border border-white/10 rounded font-mono">
              <Command size={10} className="inline" /> K
            </kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            {/* AI Status */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <Sparkles size={12} className="text-purple-400" />
              <span className="text-[11px] text-purple-300 font-medium">AI Active</span>
            </div>

            {/* Notifications */}
            <button className="relative p-2.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full text-[9px] flex items-center justify-center text-white font-bold ring-2 ring-dark-800">
                3
              </span>
            </button>

            {/* User */}
            <div className="flex items-center gap-3 pl-3 border-l border-white/10">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-sm font-semibold text-white shadow-lg shadow-blue-500/10">
                {user.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-white leading-tight">{user.name}</p>
                <p className="text-[11px] text-slate-400">{user.role || 'Project Manager'}</p>
              </div>
              <button
                onClick={logout}
                className="text-xs text-slate-400 hover:text-red-400 px-2 py-1 rounded-lg hover:bg-red-500/10 transition-colors"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-1.5 px-4 py-2 text-slate-300 hover:text-white text-sm transition rounded-xl hover:bg-white/5"
            >
              <LogIn size={16} /> Sign In
            </button>
            <button
              onClick={() => navigate('/register')}
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-xl hover:shadow-lg hover:shadow-blue-500/20 transition-all font-medium"
            >
              <UserPlus size={16} /> Get Started
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
