import { useState, useEffect } from 'react'
import { alertsAPI, projectsAPI } from '../services/api'
import { AlertTriangle, Shield, TrendingDown, DollarSign, Clock, CheckCircle2 } from 'lucide-react'

export default function Risks() {
  const [risks, setRisks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRisks()
  }, [])

  const loadRisks = async () => {
    try {
      const res = await alertsAPI.getAll()
      setRisks(res.data)
    } catch {
      setRisks([
        { id: 1, type: 'critical', project: 'Project Gamma', message: '5 tasks are blocked', recommendation: 'Immediate triage needed', category: 'schedule' },
        { id: 2, type: 'critical', project: 'Project Gamma', message: 'Health score critical: 41%', recommendation: 'Escalate to project leadership', category: 'resource' },
        { id: 3, type: 'warning', project: 'Project Beta', message: 'Sprint velocity dropping - behind schedule', recommendation: 'Consider scope reduction or resource reallocation', category: 'schedule' },
        { id: 4, type: 'warning', project: 'Project Beta', message: 'Budget utilization above 90%', recommendation: 'Review remaining scope and budget allocation', category: 'budget' },
        { id: 5, type: 'warning', project: 'Project Zeta', message: 'Sprint velocity dropping', recommendation: 'Review team capacity', category: 'resource' },
        { id: 6, type: 'info', project: 'Project Alpha', message: 'Approaching target date with 22% remaining', recommendation: 'Prioritize critical path items', category: 'schedule' },
      ])
    }
    setLoading(false)
  }

  const criticalCount = risks.filter(r => r.type === 'critical').length
  const warningCount = risks.filter(r => r.type === 'warning').length
  const infoCount = risks.filter(r => r.type === 'info').length

  const categoryIcons = {
    schedule: Clock,
    budget: DollarSign,
    resource: TrendingDown,
    technical: Shield,
  }

  const typeStyles = {
    critical: 'border-red-500/30 bg-red-500/5',
    warning: 'border-yellow-500/30 bg-yellow-500/5',
    info: 'border-blue-500/30 bg-blue-500/5',
  }

  const typeBadge = {
    critical: 'bg-red-500/20 text-red-300',
    warning: 'bg-yellow-500/20 text-yellow-300',
    info: 'bg-blue-500/20 text-blue-300',
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Risk Dashboard</h2>
        <p className="text-sm text-slate-400">AI-detected risks across all projects</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-xl border border-red-500/30 p-5">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle size={20} className="text-red-400" />
            <span className="text-sm text-slate-400">Critical</span>
          </div>
          <p className="text-3xl font-bold text-red-400">{criticalCount}</p>
        </div>
        <div className="bg-slate-800 rounded-xl border border-yellow-500/30 p-5">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={20} className="text-yellow-400" />
            <span className="text-sm text-slate-400">Warnings</span>
          </div>
          <p className="text-3xl font-bold text-yellow-400">{warningCount}</p>
        </div>
        <div className="bg-slate-800 rounded-xl border border-green-500/30 p-5">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 size={20} className="text-green-400" />
            <span className="text-sm text-slate-400">Info</span>
          </div>
          <p className="text-3xl font-bold text-green-400">{infoCount}</p>
        </div>
      </div>

      {/* Risk List */}
      <div className="space-y-3">
        {risks.map((risk) => {
          const Icon = categoryIcons[risk.category] || AlertTriangle
          return (
            <div key={risk.id} className={`bg-slate-800 rounded-xl border p-5 ${typeStyles[risk.type]}`}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  risk.type === 'critical' ? 'bg-red-500/20' : risk.type === 'warning' ? 'bg-yellow-500/20' : 'bg-blue-500/20'
                }`}>
                  <Icon size={18} className={
                    risk.type === 'critical' ? 'text-red-400' : risk.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'
                  } />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${typeBadge[risk.type]}`}>
                      {risk.type}
                    </span>
                    <span className="text-xs text-slate-500">{risk.project}</span>
                  </div>
                  <p className="text-sm text-white font-medium">{risk.message}</p>
                  <p className="text-xs text-slate-400 mt-1">Recommendation: {risk.recommendation}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
