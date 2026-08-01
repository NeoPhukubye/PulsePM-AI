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
      <div className="animate-spin w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full" />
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
              <div className="flex h-screen bg-slate-900">
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Navbar />
                  <main className="flex-1 overflow-y-auto p-6">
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
