import { Activity, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project }) {
  const statusConfig = {
    active: { color: 'bg-green-500', ring: 'ring-green-500/20', text: 'text-green-400', label: 'Healthy', glow: 'hover:shadow-green-500/5' },
    warning: { color: 'bg-yellow-500', ring: 'ring-yellow-500/20', text: 'text-yellow-400', label: 'Warning', glow: 'hover:shadow-yellow-500/5' },
    critical: { color: 'bg-red-500', ring: 'ring-red-500/20', text: 'text-red-400', label: 'Critical', glow: 'hover:shadow-red-500/5' },
    completed: { color: 'bg-blue-500', ring: 'ring-blue-500/20', text: 'text-blue-400', label: 'Complete', glow: 'hover:shadow-blue-500/5' },
  }

  const config = statusConfig[project.status] || statusConfig.active
  const isHealthy = project.health_score >= 70

  return (
    <div className={`group glass-card rounded-2xl p-5 hover:border-white/15 transition-all duration-300 stat-card ${config.glow} hover:shadow-xl relative overflow-hidden`}>
      {/* Subtle top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
        project.status === 'active' ? 'from-green-500/60 via-green-400/30 to-transparent' :
        project.status === 'warning' ? 'from-yellow-500/60 via-yellow-400/30 to-transparent' :
        project.status === 'critical' ? 'from-red-500/60 via-red-400/30 to-transparent' :
        'from-blue-500/60 via-blue-400/30 to-transparent'
      }`} />

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-base font-semibold text-white group-hover:text-gradient-blue transition-colors">{project.name}</h3>
          {project.description && (
            <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{project.description}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/5">
          <span className={`w-2 h-2 rounded-full ${config.color} ${project.status === 'critical' ? 'animate-pulse' : ''} ring-4 ${config.ring}`} />
          <span className={`text-[11px] font-medium ${config.text}`}>{config.label}</span>
        </div>
      </div>

      {/* Completion bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-400 font-medium">Progress</span>
          <span className="font-semibold text-white">{project.completion}%</span>
        </div>
        <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out relative ${
              project.completion >= 80 ? 'bg-gradient-to-r from-green-500 to-emerald-400'
              : project.completion >= 50 ? 'bg-gradient-to-r from-yellow-500 to-amber-400'
              : 'bg-gradient-to-r from-red-500 to-rose-400'
            }`}
            style={{ width: `${project.completion}%` }}
          >
            <div className="absolute inset-0 shimmer" />
          </div>
        </div>
      </div>

      {/* Health & Trend */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex items-center gap-2">
          <Activity size={13} className={config.text} />
          <span className={`text-xs font-medium ${config.text}`}>{project.health_score}% health</span>
        </div>
        <div className="flex items-center gap-1.5">
          {isHealthy ? (
            <TrendingUp size={13} className="text-green-400" />
          ) : (
            <TrendingDown size={13} className="text-red-400" />
          )}
          <span className={`text-[11px] font-medium ${isHealthy ? 'text-green-400' : 'text-red-400'}`}>
            {isHealthy ? 'On track' : 'At risk'}
          </span>
        </div>
      </div>

      {/* Hover reveal button */}
      <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/15 transition">
          <ExternalLink size={12} className="text-slate-300" />
        </button>
      </div>
    </div>
  )
}
