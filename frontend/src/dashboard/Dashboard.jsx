import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api.js'

export default function Dashboard() {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    try {
      const { resumes } = await api.get('/api/resumes')
      setResumes(resumes)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function remove(id) {
    if (!confirm('Delete this resume?')) return
    await api.del(`/api/resumes/${id}`)
    load()
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1>Your resumes</h1>
        <button onClick={() => navigate('/new')}>+ New Resume</button>
      </div>

      {loading && <div className="muted">Loading…</div>}
      {error && <div className="error">{error}</div>}

      {!loading && resumes.length === 0 && (
        <div className="card">
          <p className="muted">You don't have any resumes yet.</p>
          <button onClick={() => navigate('/new')}>Create your first resume</button>
        </div>
      )}

      <div className="resume-list">
        {resumes.map(r => (
          <div className="resume-card" key={r.id}>
            <div className="title">{r.title}</div>
            <div className="meta">
              {r.career_level} · {r.template_id} · updated {new Date(r.updated_at).toLocaleDateString()}
            </div>
            <div className="actions">
              <Link to={`/editor/${r.id}`}><button className="ghost">Edit</button></Link>
              <Link to={`/preview/${r.id}`}><button className="ghost">Preview</button></Link>
              <button className="danger" onClick={() => remove(r.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
