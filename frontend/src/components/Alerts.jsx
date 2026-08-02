import { useState, useEffect } from 'react'
import { alertsAPI } from '../services/api'
import { AlertTriangle, Bell, Wifi, CheckCircle2 } from 'lucide-react'

export default function Alerts({ alerts: propAlerts }) {
  const [alerts, setAlerts] = useState([])
  const [newAlert, setNewAlert] = useState(false)

  useEffect(() => {
    if (propAlerts && propAlerts.length > 0) {
      setAlerts(propAlerts)
      return
    }
    alertsAPI.getAll()
      .then(res => setAlerts(res.data || []))
      .catch(() => setAlerts([
        { type: 'critical', project: 'Project Gamma', message: 'Data migration blocked - 3 tasks waiting on schema fix' },
        { type: 'warning', project: 'Project Beta', message: 'Sprint velocity dropped 22% from average' },
        { type: 'warning', project: 'Project Zeta', message: 'Budget utilization above 90%' },
        { type: 'critical', project: 'Project Gamma', message: 'Health score critical: 41%' },
        { type: 'warning', project: 'DevOps Team', message: 'Team workload at 90% - risk of burnout' },
      ]))
  }, [propAlerts])

  useEffect(() => {
    if (alerts.length > 0) {
      setNewAlert(true)
      const timer = setTimeout(() => setNewAlert(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [alerts.length])

  const typeStyles = {
    critical: { bg: 'bg-red-500/8', border: 'border-red-500/20', icon: 'text-red-400', badge: 'bg-red-500/20 text-red-400 border-red-500/30' },
    warning: { bg: 'bg-yellow-500/8', border: 'border-yellow-500/20', icon: 'text-yellow-400', badge: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  }

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
            <Bell size={15} className="text-red-400" />
          </div>
          <h3 className="text-sm font-semibold text-white">Live Alerts</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 bg-green-500/10 rounded-lg border border-green-500/20">
            <Wifi size={10} className="text-green-400" />
            <span className="text-[10px] text-green-400 font-medium">LIVE</span>
          </div>
          <span className="bg-red-500/10 text-red-400 text-[11px] px-2 py-1 rounded-lg font-medium border border-red-500/20">
            {alerts.length}
          </span>
        </div>
      </div>
      <div className="space-y-2 max-h-72 overflow-y-auto">
        {alerts.slice(0, 8).map((alert, i) => {
          const style = typeStyles[alert.type] || typeStyles.warning
          return (
            <div
              key={i}
              className={`flex items-start gap-3 p-3 rounded-xl ${style.bg} border ${style.border} ${i === 0 && newAlert ? 'animate-pulse' : ''} transition-all duration-300 hover:bg-white/[0.03]`}
            >
              <AlertTriangle size={13} className={`${style.icon} mt-0.5 flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-slate-200 leading-snug">{alert.message}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[11px] text-slate-500">{alert.project}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-md uppercase font-bold border ${style.badge}`}>
                    {alert.type}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
        {alerts.length === 0 && (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 size={20} className="text-green-400" />
            </div>
            <p className="text-slate-400 text-sm">All clear - no active alerts</p>
          </div>
        )}
      </div>
    </div>
  )
}
