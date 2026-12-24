import { useState, useEffect } from 'react'
import { standupsAPI } from '../services/api'
import { MessageSquare, Clock } from 'lucide-react'

export default function StandupWidget() {
  const [standup, setStandup] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    standupsAPI.getToday()
      .then(res => setStandup(res.data))
      .catch(() => setStandup(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="glass-card rounded-2xl p-5 animate-pulse">
      <div className="h-4 bg-white/5 rounded w-32 mb-4" />
      <div className="space-y-3">
        <div className="h-3 bg-white/5 rounded w-full" />
        <div className="h-3 bg-white/5 rounded w-3/4" />
        <div className="h-3 bg-white/5 rounded w-5/6" />
      </div>
    </div>
  )

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <MessageSquare size={15} className="text-blue-400" />
          </div>
          <h3 className="text-sm font-semibold text-white">Today's Standup</h3>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <Clock size={11} />
          <span className="text-[10px]">Auto-generated</span>
        </div>
      </div>
      {standup?.standup ? (
        <div className="space-y-3 text-sm">
          <div className="p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/10">
            <h4 className="text-yellow-400 font-medium text-xs uppercase tracking-wider mb-1.5">Yesterday</h4>
            <ul className="text-slate-300 space-y-1">
              {standup.standup.yesterday.map((item, i) => (
                <li key={i} className="text-[13px] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-yellow-400/60 mt-1.5 flex-shrink-0" />
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/10">
            <h4 className="text-blue-400 font-medium text-xs uppercase tracking-wider mb-1.5">Today's Focus</h4>
            <ul className="text-slate-300 space-y-1">
              {standup.standup.today_focus.map((item, i) => (
                <li key={i} className="text-[13px] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-blue-400/60 mt-1.5 flex-shrink-0" />
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
          {standup.standup.blockers.length > 0 && (
            <div className="p-3 rounded-xl bg-red-500/5 border border-red-500/10">
              <h4 className="text-red-400 font-medium text-xs uppercase tracking-wider mb-1.5">Blockers</h4>
              <ul className="text-slate-300 space-y-1">
                {standup.standup.blockers.map((item, i) => (
                  <li key={i} className="text-[13px] flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-red-400/60 mt-1.5 flex-shrink-0" />
                    {item.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-slate-400 text-sm">No standup generated yet today</p>
          <p className="text-slate-400 text-xs mt-1">It will appear once your team is active</p>
        </div>
      )}
    </div>
  )
}
