import { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function Step3Template({ careerLevel, templateId, setTemplateId }) {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!careerLevel) return
    setLoading(true)
    api.get(`/api/templates?level=${careerLevel}`)
      .then(({ templates }) => setTemplates(templates))
      .finally(() => setLoading(false))
  }, [careerLevel])

  return (
    <div className="stack">
      <h2>Select your template</h2>
      <p className="muted">All templates are customizable later — pick the one you like best.</p>

      {loading && <div className="muted">Loading templates…</div>}

      <div className="choice-grid">
        {templates.map(t => (
          <div
            key={t.id}
            className={`choice-card ${templateId === t.id ? 'selected' : ''}`}
            onClick={() => setTemplateId(t.id)}
          >
            <h3>{t.label}</h3>
            <p className="muted">{t.id}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
