import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext.jsx'
import RequireAuth from './auth/RequireAuth.jsx'
import Login from './auth/Login.jsx'
import Signup from './auth/Signup.jsx'
import Dashboard from './dashboard/Dashboard.jsx'
import Wizard from './onboarding/Wizard.jsx'
import ResumeEditor from './editor/ResumeEditor.jsx'
import ResumePreview from './preview/ResumePreview.jsx'

function Nav() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }
  return (
    <div className="app-nav">
      <Link to={user ? '/dashboard' : '/login'} className="brand" style={{ color: 'inherit', textDecoration: 'none' }}>
        CV Builder
      </Link>
      <div className="nav-right">
        {user ? (
          <>
            <span className="muted">{user.username}</span>
            <button className="ghost" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Nav />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/new" element={<RequireAuth><Wizard /></RequireAuth>} />
        <Route path="/editor/:id" element={<RequireAuth><ResumeEditor /></RequireAuth>} />
        <Route path="/preview/:id" element={<RequireAuth><ResumePreview /></RequireAuth>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  )
}
