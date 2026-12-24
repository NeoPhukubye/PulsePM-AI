import { useState, useRef, useEffect } from 'react'
import { aiAPI } from '../services/api'
import { Bot, Send, Sparkles, Loader2, Cpu, Brain, Shield, Target, BarChart3, ClipboardList } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

const AGENTS = [
  { name: 'Project Manager', icon: ClipboardList, color: 'blue', desc: 'Monitors all projects' },
  { name: 'Risk Agent', icon: Shield, color: 'red', desc: 'Scans for risks' },
  { name: 'Standup Agent', icon: BarChart3, color: 'green', desc: 'Generates daily standups' },
  { name: 'Planning Agent', icon: Target, color: 'purple', desc: 'Optimizes sprint planning' },
  { name: 'Executive Agent', icon: Brain, color: 'cyan', desc: 'Creates executive reports' },
  { name: 'Reporting Agent', icon: Cpu, color: 'orange', desc: 'Generates sprint reports' },
]

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your AI project management assistant powered by a multi-agent orchestration system. I can analyze risks, generate standups, produce executive reports, predict delivery timelines, and help rebalance workloads.\n\nTry asking me anything about your projects.",
      orchestration: [],
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeAgents, setActiveAgents] = useState([])
  const [orchestrationStatus, setOrchestrationStatus] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    aiAPI.getOrchestrationStatus().then(res => setOrchestrationStatus(res.data)).catch(() => {})
  }, [])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setActiveAgents([])

    try {
      const res = await aiAPI.chat(input)
      const { response, orchestration, action_detected, processing_time_ms } = res.data
      setActiveAgents(orchestration || [])

      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response,
          orchestration: orchestration || [],
          action: action_detected,
          time: processing_time_ms,
        }])
        setLoading(false)
        setActiveAgents([])
      }, 600)
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm running in demo mode. Connect an OpenAI API key to enable full AI responses. The multi-agent orchestration system is fully functional.",
        orchestration: [{ agent: 'System', action: 'Fallback mode active', status: 'done' }],
      }])
      setLoading(false)
      setActiveAgents([])
    }
  }

  const quickActions = [
    "What's at risk across all projects?",
    "Generate today's standup",
    "Create an executive report",
    "Predict delivery timeline",
    "Which tasks should be prioritized?",
    "Show project status",
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">AI Assistant</h2>
          <p className="text-sm text-slate-400">Multi-agent orchestration command center</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-xs text-green-400">{AGENTS.length} Agents Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Agent Status Panel */}
        <div className="space-y-4">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Agent Status</h3>
            <div className="space-y-3">
              {AGENTS.map((agent) => (
                <div key={agent.name} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${agent.color}-500/20`}>
                    <agent.icon size={14} className={`text-${agent.color}-400`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{agent.name}</p>
                    <p className="text-[10px] text-slate-400">{agent.desc}</p>
                  </div>
                  <span className="w-2 h-2 bg-green-400 rounded-full" />
                </div>
              ))}
            </div>
          </div>

          {orchestrationStatus && (
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Today's Activity</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Alerts Generated</span>
                  <span className="text-white">{orchestrationStatus.alerts_generated_today}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Standups Generated</span>
                  <span className="text-white">{orchestrationStatus.standups_generated}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Last Scan</span>
                  <span className="text-white">{orchestrationStatus.last_scan}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-3 bg-slate-800 rounded-xl border border-slate-700 flex flex-col h-[650px]">
          {/* Agent Activity Bar */}
          {loading && activeAgents.length > 0 && (
            <div className="px-4 py-2 bg-slate-900/50 border-b border-slate-700">
              <div className="flex items-center gap-2 text-xs">
                <Sparkles size={12} className="text-yellow-400 animate-spin" />
                <span className="text-yellow-400">Agents working:</span>
                {activeAgents.map((agent, i) => (
                  <span key={i} className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full">
                    {agent.agent}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[80%]">
                  {msg.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-1">
                      <Bot size={14} className="text-blue-400" />
                      <span className="text-xs text-slate-400">AI Assistant</span>
                      {msg.action && msg.action !== 'chat' && (
                        <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full">
                          {msg.action}
                        </span>
                      )}
                    </div>
                  )}
                  <div className={`p-3 rounded-xl text-sm ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-slate-700 text-slate-200 rounded-bl-sm'
                  }`}>
                    {msg.role === 'assistant' ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p>{msg.content}</p>
                    )}
                  </div>
                  {msg.orchestration && msg.orchestration.length > 0 && msg.role === 'assistant' && (
                    <div className="mt-2 pl-2 border-l-2 border-slate-600">
                      <p className="text-xs text-slate-400 mb-1">Agent Activity:</p>
                      {msg.orchestration.map((step, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs py-0.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${step.status === 'done' ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'}`} />
                          <span className="text-slate-400">{step.agent}:</span>
                          <span className="text-slate-300">{step.action}</span>
                        </div>
                      ))}
                      {msg.time && <p className="text-xs text-slate-400 mt-1">{msg.time}ms</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && !activeAgents.length && (
              <div className="flex justify-start">
                <div className="bg-slate-700 p-3 rounded-xl text-sm text-slate-400 flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" />
                  Processing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-3">
              <p className="text-xs text-slate-400 mb-2">Quick actions:</p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(action)}
                    className="px-3 py-1.5 bg-slate-700 text-slate-300 text-xs rounded-full hover:bg-slate-600 transition"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={sendMessage} className="p-4 border-t border-slate-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, risks, or give commands..."
                className="flex-1 bg-slate-700 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
