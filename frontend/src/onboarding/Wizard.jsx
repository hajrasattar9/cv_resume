import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api.js'
import Step1Audience from './Step1Audience.jsx'
import Step2Method from './Step2Method.jsx'
import Step3Template from './Step3Template.jsx'

const STEPS = ['Get Started', 'Create Resume', 'Choose Template']

export default function Wizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [audience, setAudience] = useState('myself')
  const [careerLevel, setCareerLevel] = useState('')
  const [method, setMethod] = useState('example')
  const [templateId, setTemplateId] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  async function finish() {
    setBusy(true)
    setError(null)
    try {
      const { resume } = await api.post('/api/resumes', {
        title: 'My Resume',
        template_id: templateId,
        career_level: careerLevel,
        method,
      })
      navigate(`/editor/${resume.id}`, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const canNext =
    (step === 1 && audience && careerLevel) ||
    (step === 2 && method) ||
    (step === 3 && templateId)

  return (
    <div className="container">
      <div className="wizard-steps">
        {STEPS.map((label, i) => {
          const n = i + 1
          const cls = n === step ? 'active' : n < step ? 'done' : ''
          return (
            <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className={`step-bubble ${cls}`}>{n < step ? '✓' : n}</span>
              <span className="muted" style={{ minWidth: 110 }}>{label}</span>
              {n < STEPS.length && <span className="step-line"></span>}
            </span>
          )
        })}
      </div>

      <div className="card">
        {step === 1 && (
          <Step1Audience
            audience={audience} setAudience={setAudience}
            careerLevel={careerLevel} setCareerLevel={setCareerLevel}
          />
        )}
        {step === 2 && (
          <Step2Method method={method} setMethod={setMethod} />
        )}
        {step === 3 && (
          <Step3Template
            careerLevel={careerLevel}
            templateId={templateId}
            setTemplateId={setTemplateId}
          />
        )}

        {error && <div className="error">{error}</div>}

        <div className="wizard-footer">
          {step > 1
            ? <button className="ghost" onClick={() => setStep(step - 1)} disabled={busy}>Back</button>
            : <button className="ghost" onClick={() => navigate('/dashboard')}>Cancel</button>}
          {step < 3 && (
            <button disabled={!canNext} onClick={() => setStep(step + 1)}>Next</button>
          )}
          {step === 3 && (
            <button disabled={!canNext || busy} onClick={finish}>
              {busy ? 'Creating…' : 'Start editing'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
