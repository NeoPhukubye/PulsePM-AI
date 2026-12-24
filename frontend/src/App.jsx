import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Projects = lazy(() => import('./pages/Projects'))
const Teams = lazy(() => import('./pages/Teams'))
const Reports = lazy(() => import('./pages/Reports'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Settings = lazy(() => import('./pages/Settings'))
const Register = lazy(() => import('./pages/Register'))
const Login = lazy(() => import('./pages/Login'))
const ImportRepos = lazy(() => import('./pages/ImportRepos'))
const OAuthCallback = lazy(() => import('./pages/OAuthCallback'))
const Planning = lazy(() => import('./pages/Planning'))
const SprintPlanner = lazy(() => import('./pages/SprintPlanner'))
const Risks = lazy(() => import('./pages/Risks'))
const Standups = lazy(() => import('./pages/Standups'))
const AIAssistant = lazy(() => import('./pages/AIAssistant'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 border-2 border-blue-500/20 rounded-full" />
          <div className="absolute inset-0 w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
        <span className="text-xs text-slate-400 font-medium">Loading...</span>
      </div>
    </div>
  )
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/:provider/callback" element={<OAuthCallback />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <div className="flex h-screen bg-dark-900 overflow-hidden">
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Navbar />
                  <main className="flex-1 overflow-y-auto p-6 bg-mesh">
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/teams" element={<Teams />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/planning" element={<Planning />} />
                        <Route path="/sprint-planner" element={<SprintPlanner />} />
                        <Route path="/risks" element={<Risks />} />
                        <Route path="/standups" element={<Standups />} />
                        <Route path="/ai-assistant" element={<AIAssistant />} />
                        <Route path="/import-repos" element={<ImportRepos />} />
                      </Routes>
                    </Suspense>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          } />
        </Routes>
      </Suspense>
    </Router>
  )
}
