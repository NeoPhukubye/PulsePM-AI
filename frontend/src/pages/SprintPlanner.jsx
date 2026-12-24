import { useState, useEffect } from 'react'
import { projectsAPI } from '../services/api'
import { Target, Calendar, TrendingUp, ArrowRight, Plus, CheckCircle2 } from 'lucide-react'

export default function SprintPlanner() {
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [sprintPlan, setSprintPlan] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      const res = await projectsAPI.getAll()
      setProjects(res.data)
    } catch {
      setProjects([
        { id: 1, name: 'Project Alpha', health_score: 92, completion: 78 },
        { id: 2, name: 'Project Beta', health_score: 65, completion: 52 },
        { id: 3, name: 'Project Gamma', health_score: 41, completion: 33 },
        { id: 4, name: 'Project Delta', health_score: 81, completion: 67 },
      ])
    }
    // Demo sprint plan
    setSprintPlan({
      sprint_number: 8,
      recommended_capacity: 34,
      planned_points: 30,
      tasks: [
        { title: 'Implement user authentication flow', points: 8, priority: 'critical', assignee: 'John S.' },
        { title: 'Design dashboard redesign mockups', points: 5, priority: 'high', assignee: 'Sarah J.' },
        { title: 'Fix payment gateway timeout', points: 3, priority: 'critical', assignee: 'Mike C.' },
        { title: 'Add email notification service', points: 5, priority: 'high', assignee: 'Lisa P.' },
        { title: 'Write integration tests for API', points: 5, priority: 'medium', assignee: 'Alex R.' },
        { title: 'Optimize database queries', points: 4, priority: 'medium', assignee: 'Emma W.' },
      ],
    })
    setLoading(false)
  }

  const priorityColors = {
    critical: 'bg-red-500/20 text-red-300 border-red-500/30',
    high: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    medium: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    low: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Sprint Planner</h2>
          <p className="text-sm text-slate-400">AI-optimized sprint planning based on team velocity</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedProject || ''}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-3 py-2"
          >
            <option value="">All Projects</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Sprint Overview */}
      {sprintPlan && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
              <div className="flex items-center gap-3 mb-2">
                <Calendar size={18} className="text-blue-400" />
                <span className="text-sm text-slate-400">Sprint</span>
              </div>
              <p className="text-2xl font-bold text-white">#{sprintPlan.sprint_number}</p>
            </div>
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
              <div className="flex items-center gap-3 mb-2">
                <Target size={18} className="text-green-400" />
                <span className="text-sm text-slate-400">Capacity</span>
              </div>
              <p className="text-2xl font-bold text-white">{sprintPlan.recommended_capacity} pts</p>
            </div>
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp size={18} className="text-purple-400" />
                <span className="text-sm text-slate-400">Planned</span>
              </div>
              <p className="text-2xl font-bold text-white">{sprintPlan.planned_points} pts</p>
              <div className="mt-2 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500 rounded-full transition-all"
                  style={{ width: `${(sprintPlan.planned_points / sprintPlan.recommended_capacity) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tasks */}
          <div className="bg-slate-800 rounded-xl border border-slate-700">
            <div className="p-4 border-b border-slate-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Sprint Backlog (AI-Recommended)</h3>
              <span className="text-xs text-slate-400">{sprintPlan.tasks.length} tasks</span>
            </div>
            <div className="divide-y divide-slate-700">
              {sprintPlan.tasks.map((task, i) => (
                <div key={i} className="p-4 flex items-center gap-4 hover:bg-slate-750">
                  <CheckCircle2 size={18} className="text-slate-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium">{task.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{task.assignee}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded border ${priorityColors[task.priority]}`}>
                    {task.priority}
                  </span>
                  <span className="text-sm font-medium text-slate-300 w-12 text-right">{task.points} pts</span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-slate-700 flex items-center justify-between">
              <span className="text-sm text-slate-400">
                Total: {sprintPlan.planned_points} / {sprintPlan.recommended_capacity} points
              </span>
              <span className="text-sm text-green-400">
                {sprintPlan.recommended_capacity - sprintPlan.planned_points} pts remaining capacity
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
