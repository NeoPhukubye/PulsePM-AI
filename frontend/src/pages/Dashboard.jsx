import { useState, useEffect, useRef } from 'react'
import { projectsAPI, alertsAPI, aiAPI } from '../services/api'
import ProjectCard from '../components/ProjectCard'
import Alerts from '../components/Alerts'
import StandupWidget from '../components/StandupWidget'
import AIChat from '../components/AIChat'
import RiskPanel from '../components/RiskPanel'
import { Activity, AlertTriangle, CheckCircle2, Users, FolderKanban, Bug, Shield, TrendingUp, Sparkles } from 'lucide-react'

function HealthGauge({ value, label }) {
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const progress = ((100 - value) / 100) * circumference
  const color = value >= 80 ? '#22c55e' : value >= 60 ? '#eab308' : '#ef4444'
  const bgColor = value >= 80 ? 'rgba(34,197,94,0.1)' : value >= 60 ? 'rgba(234,179,8,0.1)' : 'rgba(239,68,68,0.1)'

  return (
    <div className="flex flex-col items-center group">
      <div className="relative">
        <svg width="88" height="88" className="transform -rotate-90">
          <circle cx="44" cy="44" r={radius} fill={bgColor} stroke="#1e293b" strokeWidth="6" />
          <circle
            cx="44" cy="44" r={radius} fill="none"
            stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={progress}
            className="transition-all duration-1000 ease-out"
            style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-white">{value}%</span>
        </div>
      </div>
      <p className="text-xs text-slate-400 mt-2 group-hover:text-white transition-colors">{label}</p>
    </div>
  )
}

function AnimatedStat({ label, value, icon: Icon, color, trend, delay = 0 }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const numVal = typeof value === 'string' ? parseInt(value) : value
    if (isNaN(numVal)) { setDisplayValue(value); return }
    let start = 0
    const duration = 1000
    const increment = numVal / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= numVal) { setDisplayValue(numVal); clearInterval(timer) }
      else setDisplayValue(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [value])

  const colorConfig = {
    blue: { bg: 'from-blue-500/10 to-blue-600/5', border: 'border-blue-500/20', icon: 'text-blue-400', glow: 'group-hover:shadow-blue-500/10' },
    green: { bg: 'from-green-500/10 to-green-600/5', border: 'border-green-500/20', icon: 'text-green-400', glow: 'group-hover:shadow-green-500/10' },
    purple: { bg: 'from-purple-500/10 to-purple-600/5', border: 'border-purple-500/20', icon: 'text-purple-400', glow: 'group-hover:shadow-purple-500/10' },
    cyan: { bg: 'from-cyan-500/10 to-cyan-600/5', border: 'border-cyan-500/20', icon: 'text-cyan-400', glow: 'group-hover:shadow-cyan-500/10' },
    red: { bg: 'from-red-500/10 to-red-600/5', border: 'border-red-500/20', icon: 'text-red-400', glow: 'group-hover:shadow-red-500/10' },
    orange: { bg: 'from-orange-500/10 to-orange-600/5', border: 'border-orange-500/20', icon: 'text-orange-400', glow: 'group-hover:shadow-orange-500/10' },
    yellow: { bg: 'from-yellow-500/10 to-yellow-600/5', border: 'border-yellow-500/20', icon: 'text-yellow-400', glow: 'group-hover:shadow-yellow-500/10' },
  }

  const c = colorConfig[color]

  return (
    <div
      className={`group stat-card bg-gradient-to-br ${c.bg} rounded-xl p-4 border ${c.border} backdrop-blur-sm relative overflow-hidden animate-slide-up ${c.glow} hover:shadow-xl`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center`}>
            <Icon size={16} className={c.icon} />
          </div>
          {trend && (
            <span className={`text-[11px] px-2 py-0.5 rounded-md font-medium ${trend > 0 ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
        <p className="text-2xl font-bold text-white tracking-tight">{typeof displayValue === 'number' ? displayValue : value}{typeof value === 'string' && value.includes('%') ? '%' : ''}</p>
        <p className="text-slate-400 text-xs mt-1 font-medium">{label}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [projects, setProjects] = useState([])
  const [alerts, setAlerts] = useState([])
  const [wsAlerts, setWsAlerts] = useState([])
  const wsRef = useRef(null)

  const stats = {
    activeProjects: 6,
    overallHealth: 87,
    teams: 6,
    developers: 42,
    highRisks: 3,
    criticalBugs: 7,
    blockedTasks: 12,
  }

  useEffect(() => {
    projectsAPI.getAll().then(res => setProjects(res.data)).catch(() => {
      setProjects([
        { id: 1, name: 'Project Alpha', health_score: 92, completion: 78, status: 'active' },
        { id: 2, name: 'Project Beta', health_score: 65, completion: 52, status: 'warning' },
        { id: 3, name: 'Project Gamma', health_score: 41, completion: 33, status: 'critical' },
        { id: 4, name: 'Project Delta', health_score: 81, completion: 67, status: 'active' },
        { id: 5, name: 'Project Epsilon', health_score: 88, completion: 85, status: 'active' },
        { id: 6, name: 'Project Zeta', health_score: 58, completion: 44, status: 'warning' },
      ])
    })
    alertsAPI.getAll().then(res => setAlerts(res.data)).catch(() => {})

    const wsUrl = `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.hostname}:8000/ws`
    try {
      const ws = new WebSocket(wsUrl)
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data)
        if (data.type === 'alert') {
          setWsAlerts(prev => [...data.data, ...prev].slice(0, 10))
        }
      }
      wsRef.current = ws
    } catch {}

    return () => { wsRef.current?.close() }
  }, [])

  const allAlerts = [...wsAlerts, ...alerts]

  return (
    <div className="space-y-6 relative">
      {/* Subtle background mesh */}
      <div className="fixed inset-0 bg-mesh pointer-events-none" />

      <div className="relative space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between animate-slide-up">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Dashboard</h2>
            <p className="text-slate-400 text-sm mt-0.5">AI-powered portfolio intelligence</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl">
            <Sparkles size={14} className="text-green-400" />
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-medium">6 AI Agents Active</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          <AnimatedStat label="Active Projects" value={stats.activeProjects} icon={FolderKanban} color="blue" trend={2} delay={0} />
          <AnimatedStat label="Overall Health" value={`${stats.overallHealth}%`} icon={Activity} color="green" trend={5} delay={50} />
          <AnimatedStat label="Teams" value={stats.teams} icon={Users} color="purple" delay={100} />
          <AnimatedStat label="Developers" value={stats.developers} icon={Users} color="cyan" delay={150} />
          <AnimatedStat label="High Risks" value={stats.highRisks} icon={AlertTriangle} color="red" trend={-1} delay={200} />
          <AnimatedStat label="Critical Bugs" value={stats.criticalBugs} icon={Bug} color="orange" trend={-3} delay={250} />
          <AnimatedStat label="Blocked Tasks" value={stats.blockedTasks} icon={Shield} color="yellow" trend={2} delay={300} />
        </div>

        {/* Health Gauges */}
        <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Portfolio Health</h3>
            <span className="text-xs text-slate-400 px-3 py-1 bg-white/5 rounded-lg">Live Monitoring</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {(projects.length > 0 ? projects : [
              { name: 'Alpha', health_score: 92 }, { name: 'Beta', health_score: 65 },
              { name: 'Gamma', health_score: 41 }, { name: 'Delta', health_score: 81 },
              { name: 'Epsilon', health_score: 88 }, { name: 'Zeta', health_score: 58 },
            ]).map((p, i) => (
              <HealthGauge key={i} value={p.health_score} label={p.name} />
            ))}
          </div>
        </div>

        {/* Main Grid: Projects + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Projects Overview</h3>
                <button className="text-xs text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 transition-colors">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(projects.length > 0 ? projects : [
                  { id: 1, name: 'Project Alpha', health_score: 92, completion: 78, status: 'active' },
                  { id: 2, name: 'Project Beta', health_score: 65, completion: 52, status: 'warning' },
                  { id: 3, name: 'Project Gamma', health_score: 41, completion: 33, status: 'critical' },
                  { id: 4, name: 'Project Delta', health_score: 81, completion: 67, status: 'active' },
                  { id: 5, name: 'Project Epsilon', health_score: 88, completion: 85, status: 'active' },
                  { id: 6, name: 'Project Zeta', health_score: 58, completion: 44, status: 'warning' },
                ]).map(p => <ProjectCard key={p.id} project={p} />)}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Alerts alerts={allAlerts} />
            <StandupWidget />
            <RiskPanel />
          </div>
        </div>

        {/* AI Chat */}
        <AIChat />
      </div>
    </div>
  )
}
