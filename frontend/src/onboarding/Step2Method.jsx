export default function Step2Method({ method, setMethod }) {
  return (
    <div className="stack">
      <h2>Great choice!</h2>
      <p className="muted">How would you like to create your new resume?</p>

      <div className="choice-grid">
        <div
          className={`choice-card ${method === 'example' ? 'selected' : ''}`}
          onClick={() => setMethod('example')}
        >
          <h3>Use example content</h3>
          <p>Start with a pre-written example to jump-start your resume.</p>
        </div>
        <div
          className={`choice-card ${method === 'scratch' ? 'selected' : ''}`}
          onClick={() => setMethod('scratch')}
        >
          <h3>Start from scratch</h3>
          <p>Start with a blank canvas and build from scratch.</p>
        </div>
      </div>
    </div>
  )
}
