import { useState, useEffect } from 'react'
import { standupsAPI } from '../services/api'
import { Calendar, Clock, Users, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react'

export default function Standups() {
  const [todayStandup, setTodayStandup] = useState(null)
  const [history, setHistory] = useState([])
  const [generating, setGenerating] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [todayRes, historyRes] = await Promise.allSettled([
        standupsAPI.getToday(),
        standupsAPI.getHistory(),
      ])
      if (todayRes.status === 'fulfilled') setTodayStandup(todayRes.value.data)
      if (historyRes.status === 'fulfilled') setHistory(historyRes.value.data)
    } catch {
      // Use demo data
      setTodayStandup({
        date: new Date().toISOString().split('T')[0],
        summary: "All teams are making progress. Backend team completed auth module. Frontend team is finishing the dashboard redesign. 2 blockers identified in DevOps pipeline.",
        highlights: [
          { team: 'Backend', done: 'Auth module complete', doing: 'API rate limiting', blockers: 'None' },
          { team: 'Frontend', done: 'Dashboard charts', doing: 'Sprint planner UI', blockers: 'Design specs pending' },
          { team: 'DevOps', done: 'CI pipeline fix', doing: 'Kubernetes migration', blockers: 'Resource quota approval' },
          { team: 'QA', done: '15 test cases', doing: 'Integration testing', blockers: 'None' },
        ],
      })
      setHistory([
        { id: 1, date: '2024-01-14', projects_covered: 4, blockers: 1, team_count: 6 },
        { id: 2, date: '2024-01-13', projects_covered: 4, blockers: 3, team_count: 6 },
        { id: 3, date: '2024-01-12', projects_covered: 4, blockers: 2, team_count: 6 },
        { id: 4, date: '2024-01-11', projects_covered: 4, blockers: 0, team_count: 6 },
        { id: 5, date: '2024-01-10', projects_covered: 4, blockers: 4, team_count: 6 },
      ])
    }
    setLoading(false)
  }

  const handleGenerate = async () => {
    setGenerating(true)
    try {
      const res = await standupsAPI.generate()
      setTodayStandup(res.data)
    } catch {
      // Demo fallback already loaded
    }
    setGenerating(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw size={24} className="animate-spin text-blue-400" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Standups</h2>
          <p className="text-sm text-slate-400">AI-generated daily team summaries</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
        >
          <RefreshCw size={16} className={generating ? 'animate-spin' : ''} />
          {generating ? 'Generating...' : 'Generate Standup'}
        </button>
      </div>

      {/* Today's Standup */}
      {todayStandup && (
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={18} className="text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Today's Standup</h3>
            <span className="text-xs text-slate-400">{todayStandup.date}</span>
          </div>

          <p className="text-slate-300 text-sm mb-6">{todayStandup.summary}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {todayStandup.highlights?.map((item, i) => (
              <div key={i} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Users size={14} className="text-purple-400" />
                  {item.team}
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={12} className="text-green-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-400">Done: </span>
                      <span className="text-slate-300">{item.done}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock size={12} className="text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-400">Doing: </span>
                      <span className="text-slate-300">{item.doing}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle size={12} className={`mt-0.5 shrink-0 ${item.blockers === 'None' ? 'text-slate-400' : 'text-red-400'}`} />
                    <div>
                      <span className="text-slate-400">Blockers: </span>
                      <span className={item.blockers === 'None' ? 'text-slate-400' : 'text-red-300'}>{item.blockers}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      <div className="bg-slate-800 rounded-xl border border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <h3 className="text-lg font-semibold text-white">History</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left p-4 text-slate-400 text-sm">Date</th>
              <th className="text-left p-4 text-slate-400 text-sm">Projects Covered</th>
              <th className="text-left p-4 text-slate-400 text-sm">Teams</th>
              <th className="text-left p-4 text-slate-400 text-sm">Blockers</th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry) => (
              <tr key={entry.id} className="border-b border-slate-700 hover:bg-slate-750">
                <td className="p-4 text-white text-sm">{entry.date}</td>
                <td className="p-4 text-slate-300 text-sm">{entry.projects_covered}</td>
                <td className="p-4 text-slate-300 text-sm">{entry.team_count}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    entry.blockers === 0 ? 'bg-green-900/50 text-green-300' :
                    entry.blockers <= 2 ? 'bg-yellow-900/50 text-yellow-300' :
                    'bg-red-900/50 text-red-300'
                  }`}>
                    {entry.blockers}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
