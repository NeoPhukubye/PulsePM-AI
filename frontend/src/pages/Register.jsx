import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, User, Mail, Lock, ArrowRight, CheckCircle, Github, Zap, ArrowLeft } from 'lucide-react'

function GitLabIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z"/>
    </svg>
  )
}

export default function Register() {
  const [mode, setMode] = useState('choose')
  const [form, setForm] = useState({ company_name: '', name: '', email: '', password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      const endpoint = mode === 'company' ? '/api/auth/register/company' : '/api/auth/register'
      const body = mode === 'company'
        ? { company_name: form.company_name, admin_name: form.name, admin_email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password }

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Registration failed')

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify({ id: data.user_id, name: form.name, email: form.email }))
      setSuccess(true)
      setTimeout(() => navigate('/'), 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        </div>
        <div className="glass-card rounded-2xl p-10 text-center max-w-md animate-slide-up shadow-2xl">
          <div className="w-16 h-16 bg-green-500/15 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-green-500/20">
            <CheckCircle size={32} className="text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">You're all set!</h2>
          <p className="text-slate-400 text-sm">Your workspace is ready. AI agents are now monitoring your portfolio.</p>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            Redirecting to dashboard...
          </div>
        </div>
      </div>
    )
  }

  const handleOAuth = async (provider) => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/${provider}/login`)
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch {
      const demoUser = { id: 1, name: `Demo ${provider} User`, email: `demo@${provider}.com`, role: 'member', [`${provider}_token`]: 'demo_token' }
      localStorage.setItem('token', 'demo_token')
      localStorage.setItem('user', JSON.stringify(demoUser))
      navigate('/import-repos')
    }
  }

  if (mode === 'choose') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-900 p-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
        </div>

        <div className="max-w-lg w-full space-y-6 relative">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Zap size={22} className="text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white">Join PulsePM</h1>
            <p className="text-slate-500 mt-2">AI-powered project intelligence for modern teams</p>
          </div>

          {/* OAuth Quick Signup */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleOAuth('github')}
              className="flex items-center justify-center gap-2 py-3.5 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 hover:border-white/20 transition-all font-medium text-sm"
            >
              <Github size={18} />
              GitHub
            </button>
            <button
              onClick={() => handleOAuth('gitlab')}
              className="flex items-center justify-center gap-2 py-3.5 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 hover:border-white/20 transition-all font-medium text-sm"
            >
              <GitLabIcon size={18} />
              GitLab
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-slate-500">or register with email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <button
            onClick={() => setMode('company')}
            className="w-full glass-card rounded-2xl p-5 hover:border-blue-500/30 transition-all text-left group stat-card"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center group-hover:bg-blue-500/20 transition border border-blue-500/20">
                <Building2 size={20} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-white">Register Company</h3>
                <p className="text-xs text-slate-500 mt-0.5">Set up your organization and invite your team</p>
              </div>
              <ArrowRight size={16} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </div>
          </button>

          <button
            onClick={() => setMode('individual')}
            className="w-full glass-card rounded-2xl p-5 hover:border-purple-500/30 transition-all text-left group stat-card"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-purple-500/10 rounded-xl flex items-center justify-center group-hover:bg-purple-500/20 transition border border-purple-500/20">
                <User size={20} className="text-purple-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-white">Individual Signup</h3>
                <p className="text-xs text-slate-500 mt-0.5">Join as a project manager or team member</p>
              </div>
              <ArrowRight size={16} className="text-slate-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
          </button>

          <p className="text-center text-slate-500 text-sm">
            Already have an account?{' '}
            <button onClick={() => navigate('/login')} className="text-blue-400 hover:text-blue-300 font-medium">
              Sign in
            </button>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-md w-full relative">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white">
            {mode === 'company' ? 'Register Your Company' : 'Create Account'}
          </h1>
          <p className="text-slate-500 mt-2 text-sm">AI-powered monitoring starts immediately</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5 shadow-2xl">
          {mode === 'company' && (
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Company Name</label>
              <div className="relative group">
                <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="text" required placeholder="Acme Corp"
                  value={form.company_name} onChange={e => setForm({ ...form, company_name: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium">Full Name</label>
            <div className="relative group">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
              <input
                type="text" required placeholder="John Smith"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium">Email Address</label>
            <div className="relative group">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
              <input
                type="email" required placeholder="john@company.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium">Password</label>
            <div className="relative group">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
              <input
                type="password" required placeholder="Min 6 characters"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium">Confirm Password</label>
            <div className="relative group">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
              <input
                type="password" required placeholder="Repeat password"
                value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all text-sm"
              />
            </div>
          </div>

          {/* Notification preferences */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-2.5">
            <p className="text-xs font-semibold text-white mb-2">Email Notifications</p>
            <label className="flex items-center gap-2.5 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500/40" />
              <span className="text-xs">Project behind schedule alerts</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500/40" />
              <span className="text-xs">Critical risk notifications</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500/40" />
              <span className="text-xs">Weekly portfolio report</span>
            </label>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-sm text-red-400 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 transition-all text-sm"
          >
            {loading ? 'Creating account...' : mode === 'company' ? 'Register Company' : 'Create Account'}
          </button>

          <button type="button" onClick={() => setMode('choose')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-white transition-colors">
            <ArrowLeft size={14} />
            Back
          </button>
        </form>
      </div>
    </div>
  )
}
