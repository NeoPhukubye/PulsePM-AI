import { useState, useEffect } from 'react'
import { alertsAPI } from '../services/api'
import { ShieldAlert } from 'lucide-react'

export default function RiskPanel() {
  const [risks, setRisks] = useState([])

  useEffect(() => {
    alertsAPI.getAll()
      .then(res => setRisks(res.data || []))
      .catch(() => setRisks([]))
  }, [])

  const severityColors = {
    critical: 'border-l-red-500 bg-red-500/5',
    warning: 'border-l-yellow-500 bg-yellow-500/5',
    info: 'border-l-blue-500 bg-blue-500/5',
  }

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
          <ShieldAlert size={15} className="text-orange-400" />
        </div>
        <h3 className="text-sm font-semibold text-white">Risk Monitor</h3>
      </div>
      {risks.length > 0 ? (
        <div className="space-y-2.5">
          {risks.slice(0, 5).map((risk, i) => (
            <div key={i} className={`p-3 rounded-xl border-l-[3px] ${severityColors[risk.type] || severityColors.info} border border-white/5 hover:bg-white/[0.03] transition-colors`}>
              <div className="flex justify-between items-start">
                <span className="text-[13px] font-medium text-white">{risk.project}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase ${
                  risk.type === 'critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                }`}>
                  {risk.type}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{risk.message}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-slate-500 text-sm">No active risks detected</p>
          <p className="text-slate-600 text-xs mt-1">AI is monitoring your portfolio</p>
        </div>
      )}
    </div>
  )
}
