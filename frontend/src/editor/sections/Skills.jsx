export default function Skills({ value, onChange }) {
  const entries = value || []

  function update(i, patch) {
    onChange(entries.map((e, idx) => idx === i ? { ...e, ...patch } : e))
  }
  function add() { onChange([...entries, { name: '', level: 3 }]) }
  function remove(i) { onChange(entries.filter((_, idx) => idx !== i)) }

  return (
    <div className="section-card">
      <header>
        <h2>Skills</h2>
        <button onClick={add} className="ghost">+ Add skill</button>
      </header>
      {entries.length === 0 && <p className="muted">No skills yet.</p>}
      {entries.map((e, i) => (
        <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-end' }}>
          <div style={{ flex: 2 }}>
            <label>Skill</label>
            <input value={e.name} onChange={(ev) => update(i, { name: ev.target.value })} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Level (1-5)</label>
            <select value={e.level} onChange={(ev) => update(i, { level: parseInt(ev.target.value, 10) })}>
              {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <button className="danger" onClick={() => remove(i)}>×</button>
        </div>
      ))}
    </div>
  )
}
