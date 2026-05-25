import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../api.js'
import PersonalInfo from './sections/PersonalInfo.jsx'
import Summary from './sections/Summary.jsx'
import WorkExperience from './sections/WorkExperience.jsx'
import Education from './sections/Education.jsx'
import Skills from './sections/Skills.jsx'

export default function ResumeEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [resume, setResume] = useState(null)
  const [data, setData] = useState(null)
  const [title, setTitle] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [savedAt, setSavedAt] = useState(null)

  useEffect(() => {
    api.get(`/api/resumes/${id}`)
      .then(({ resume }) => {
        setResume(resume)
        setData(resume.data)
        setTitle(resume.title)
      })
      .catch(err => setError(err.message))
  }, [id])

  function patchData(key, value) {
    setData(prev => ({ ...prev, [key]: value }))
  }

  async function save() {
    setSaving(true)
    setError(null)
    try {
      const { resume: updated } = await api.put(`/api/resumes/${id}`, { title, data })
      setResume(updated)
      setSavedAt(new Date())
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (error && !resume) return <div className="container"><div className="error">{error}</div></div>
  if (!resume || !data) return <div className="container"><div className="muted">Loading…</div></div>

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, gap: 12 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ fontSize: 18, fontWeight: 600, maxWidth: 400 }}
        />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {savedAt && <span className="muted" style={{ fontSize: 12 }}>Saved {savedAt.toLocaleTimeString()}</span>}
          <Link to="/dashboard"><button className="ghost">Dashboard</button></Link>
          <button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          <button onClick={() => navigate(`/preview/${id}`)} className="ghost">Preview</button>
        </div>
      </div>
      <div className="muted" style={{ marginBottom: 16, fontSize: 13 }}>
        Template: <strong>{resume.template_id}</strong> · Career level: <strong>{resume.career_level}</strong>
      </div>
      {error && <div className="error">{error}</div>}

      <div className="editor-layout">
        <PersonalInfo value={data.personal} onChange={(v) => patchData('personal', v)} />
        <Summary value={data.summary} onChange={(v) => patchData('summary', v)} />
        <WorkExperience value={data.work_experience} onChange={(v) => patchData('work_experience', v)} />
        <Education value={data.education} onChange={(v) => patchData('education', v)} />
        <Skills value={data.skills} onChange={(v) => patchData('skills', v)} />
      </div>
    </div>
  )
}
