import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

export default function Signup() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await register(username.trim(), password)
      // First-time signup goes straight into the onboarding wizard.
      navigate('/new', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="center">
      <form className="card auth-card stack" onSubmit={submit}>
        <h1>Create your account</h1>
        <div>
          <label>Username (min 3 chars)</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required minLength={3} />
        </div>
        <div>
          <label>Password (min 6 chars)</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        </div>
        <button type="submit" disabled={busy}>{busy ? 'Creating…' : 'Sign up'}</button>
        {error && <div className="error">{error}</div>}
        <div className="switch">Already have an account? <Link to="/login">Sign in</Link></div>
      </form>
    </div>
  )
}
