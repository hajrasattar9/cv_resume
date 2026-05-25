import { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function Step1Audience({ audience, setAudience, careerLevel, setCareerLevel }) {
  const [levels, setLevels] = useState([])

  useEffect(() => {
    api.get('/api/templates').then(({ career_levels }) => setLevels(career_levels))
  }, [])

  return (
    <div className="stack">
      <h2>Who are you building resumes for?</h2>
      <p className="muted">Select the option that fits you best.</p>

      <div className="choice-grid">
        <div
          className={`choice-card ${audience === 'myself' ? 'selected' : ''}`}
          onClick={() => setAudience('myself')}
        >
          <h3>For Myself</h3>
          <p>Build a single resume for your own job search.</p>
        </div>
        <div
          className={`choice-card ${audience === 'business' ? 'selected' : ''}`}
          onClick={() => setAudience('business')}
        >
          <h3>For Business / Clients</h3>
          <p>Coming soon — manage multiple client resumes.</p>
        </div>
      </div>

      <div>
        <label>Your current level of career experience</label>
        <select value={careerLevel} onChange={(e) => setCareerLevel(e.target.value)}>
          <option value="">Select…</option>
          {levels.map(l => (
            <option key={l.id} value={l.id}>{l.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
