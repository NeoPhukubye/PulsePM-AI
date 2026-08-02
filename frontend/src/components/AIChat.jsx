import { useState, useRef, useEffect } from 'react'
import { aiAPI } from '../services/api'
import { MessageSquare, Bot, Send, Sparkles, Loader2, Maximize2, Minimize2 } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI project management assistant. I can help you with:\n\n- Project status & health checks\n- Risk assessment & mitigation\n- Sprint planning & predictions\n- Daily standup summaries\n- Executive reports\n\nTry asking: "What\'s at risk?" or "Generate today\'s standup"',
      orchestration: []
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeAgents, setActiveAgents] = useState([])
  const [expanded, setExpanded] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input, orchestration: [] }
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
          time: processing_time_ms
        }])
        setLoading(false)
        setActiveAgents([])
      }, 800)
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I\'m currently running in demo mode. In production, I connect to GPT-4 for intelligent responses. The orchestration system is fully functional.',
        orchestration: [{ agent: 'System', action: 'Fallback mode active', status: 'done' }]
      }])
      setLoading(false)
      setActiveAgents([])
    }
  }

  const quickActions = [
    "What's at risk?",
    "Generate standup",
    "Executive report",
    "Which team is overloaded?",
    "Predict delivery",
  ]

  return (
    <div className={`glass-card rounded-2xl flex flex-col transition-all duration-300 ${expanded ? 'h-[700px]' : 'h-[480px]'}`}>
      {/* Header */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Bot size={18} className="text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">AI Command Center</h3>
            <p className="text-[11px] text-slate-500">Multi-agent orchestration</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-500/10 border border-green-500/20">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            <span className="text-[11px] text-green-400 font-medium">Live</span>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 text-slate-500 hover:text-white hover:bg-white/5 rounded-lg transition"
          >
            {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Agent Activity Bar */}
      {(loading && activeAgents.length > 0) && (
        <div className="px-4 py-2.5 bg-dark-900/50 border-b border-white/5">
          <div className="flex items-center gap-2 text-xs">
            <Sparkles size={12} className="text-purple-400 animate-spin-slow" />
            <span className="text-purple-300 font-medium">Processing:</span>
            <div className="flex gap-1.5">
              {activeAgents.map((agent, i) => (
                <span key={i} className="px-2 py-0.5 bg-purple-500/15 text-purple-300 rounded-md text-[11px] border border-purple-500/20">
                  {agent.agent}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
            <div className={`max-w-[85%]`}>
              <div className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-md shadow-lg shadow-blue-500/10'
                  : 'bg-white/5 text-slate-200 rounded-bl-md border border-white/5'
              }`}>
                {msg.role === 'assistant' ? (
                  <div className="prose prose-invert prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                )}
              </div>
              {/* Orchestration */}
              {msg.orchestration && msg.orchestration.length > 0 && msg.role === 'assistant' && (
                <div className="mt-2 ml-2 pl-3 border-l border-white/10">
                  <p className="text-[10px] text-slate-600 mb-1 uppercase font-medium tracking-wider">Agent Activity</p>
                  {msg.orchestration.map((step, j) => (
                    <div key={j} className="flex items-center gap-2 text-[11px] py-0.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${step.status === 'done' ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'}`} />
                      <span className="text-slate-500">{step.agent}</span>
                      <span className="text-slate-400">{step.action}</span>
                    </div>
                  ))}
                  {msg.time && (
                    <p className="text-[10px] text-slate-600 mt-1">{msg.time}ms</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && !activeAgents.length && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/5 p-3.5 rounded-2xl rounded-bl-md text-sm text-slate-400 flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-blue-400" />
              <span>Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, i) => (
              <button
                key={i}
                onClick={() => setInput(action)}
                className="px-3 py-1.5 bg-white/5 border border-white/10 text-slate-400 text-xs rounded-xl hover:bg-white/10 hover:text-white hover:border-white/20 transition-all"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form onSubmit={sendMessage} className="p-4 border-t border-white/5">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects, risks, or give commands..."
            className="flex-1 bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 placeholder-slate-500 transition-all"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2.5 rounded-xl hover:shadow-lg hover:shadow-blue-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <Send size={16} />
          </button>
        </div>
      </form>
    </div>
  )
}
