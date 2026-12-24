import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard, FolderKanban, Hammer, CalendarDays, Users,
  BarChart3, AlertTriangle, MessageSquare, FileText, Bot,
  Settings, Zap, ChevronLeft, ChevronRight
} from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/planning', label: 'ForgeMind AI', icon: Hammer, badge: 'AI' },
  { to: '/sprint-planner', label: 'Sprint Planner', icon: CalendarDays },
  { to: '/teams', label: 'Teams', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/risks', label: 'Risks', icon: AlertTriangle },
  { to: '/standups', label: 'Standups', icon: MessageSquare },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Bot, badge: 'NEW' },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-72'} bg-dark-800/80 backdrop-blur-xl border-r border-white/5 flex flex-col transition-all duration-300 relative`}>
      {/* Logo */}
      <div className="p-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
          <Zap size={20} className="text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-lg font-bold text-white tracking-tight">PulsePM</h1>
            <p className="text-[10px] text-slate-400 -mt-0.5 font-medium uppercase tracking-wider">AI-Powered</p>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-dark-600 border border-white/10 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-dark-500 transition z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-2 space-y-1 overflow-y-auto">
        {links.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative ${
                isActive
                  ? 'nav-link-active text-white font-medium'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                  isActive ? 'bg-blue-500/20' : 'group-hover:bg-white/5'
                }`}>
                  <Icon size={18} className={isActive ? 'text-blue-400' : ''} />
                </div>
                {!collapsed && (
                  <span className="text-sm animate-fade-in">{label}</span>
                )}
                {!collapsed && badge && (
                  <span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase ${
                    badge === 'AI' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                    'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  }`}>
                    {badge}
                  </span>
                )}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-gradient-to-b from-blue-400 to-purple-500 rounded-r-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom section */}
      {!collapsed && (
        <div className="p-4 m-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-medium">System Online</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">6 AI agents monitoring your portfolio in real-time</p>
        </div>
      )}
    </aside>
  )
}
