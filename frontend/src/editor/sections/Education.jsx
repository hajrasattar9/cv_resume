function emptyEntry() {
  return { school: '', degree: '', start: '', end: '' }
}

export default function Education({ value, onChange }) {
  const entries = value || []

  function update(i, patch) {
    onChange(entries.map((e, idx) => idx === i ? { ...e, ...patch } : e))
  }
  function add() { onChange([...entries, emptyEntry()]) }
  function remove(i) { onChange(entries.filter((_, idx) => idx !== i)) }

  return (
    <div className="section-card">
      <header>
        <h2>Education</h2>
        <button onClick={add} className="ghost">+ Add entry</button>
      </header>
      {entries.length === 0 && <p className="muted">No entries yet.</p>}
      {entries.map((e, i) => (
        <div className="entry-card" key={i}>
          <div className="row">
            <div>
              <label>School</label>
              <input value={e.school} onChange={(ev) => update(i, { school: ev.target.value })} />
            </div>
            <div>
              <label>Degree</label>
              <input value={e.degree} onChange={(ev) => update(i, { degree: ev.target.value })} />
            </div>
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <div>
              <label>Start</label>
              <input value={e.start} onChange={(ev) => update(i, { start: ev.target.value })} placeholder="2018-09" />
            </div>
            <div>
              <label>End</label>
              <input value={e.end} onChange={(ev) => update(i, { end: ev.target.value })} placeholder="2022-05" />
            </div>
          </div>
          <div className="entry-actions">
            <button className="danger" onClick={() => remove(i)}>Remove entry</button>
          </div>
        </div>
      ))}
    </div>
  )
}
