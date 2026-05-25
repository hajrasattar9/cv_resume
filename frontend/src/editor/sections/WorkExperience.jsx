function emptyEntry() {
  return { company: '', title: '', start: '', end: '', bullets: [''] }
}

export default function WorkExperience({ value, onChange }) {
  const entries = value || []

  function update(i, patch) {
    const next = entries.map((e, idx) => idx === i ? { ...e, ...patch } : e)
    onChange(next)
  }
  function add() { onChange([...entries, emptyEntry()]) }
  function remove(i) { onChange(entries.filter((_, idx) => idx !== i)) }

  function setBullet(i, bi, val) {
    const bullets = entries[i].bullets.map((b, idx) => idx === bi ? val : b)
    update(i, { bullets })
  }
  function addBullet(i) { update(i, { bullets: [...entries[i].bullets, ''] }) }
  function removeBullet(i, bi) {
    update(i, { bullets: entries[i].bullets.filter((_, idx) => idx !== bi) })
  }

  return (
    <div className="section-card">
      <header>
        <h2>Work experience</h2>
        <button onClick={add} className="ghost">+ Add entry</button>
      </header>
      {entries.length === 0 && <p className="muted">No entries yet — click "Add entry".</p>}
      {entries.map((e, i) => (
        <div className="entry-card" key={i}>
          <div className="row">
            <div>
              <label>Company</label>
              <input value={e.company} onChange={(ev) => update(i, { company: ev.target.value })} />
            </div>
            <div>
              <label>Title</label>
              <input value={e.title} onChange={(ev) => update(i, { title: ev.target.value })} />
            </div>
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <div>
              <label>Start (YYYY-MM)</label>
              <input value={e.start} onChange={(ev) => update(i, { start: ev.target.value })} placeholder="2022-06" />
            </div>
            <div>
              <label>End (YYYY-MM or "present")</label>
              <input value={e.end} onChange={(ev) => update(i, { end: ev.target.value })} placeholder="present" />
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <label>Bullets</label>
            {(e.bullets || []).map((b, bi) => (
              <div key={bi} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                <input value={b} onChange={(ev) => setBullet(i, bi, ev.target.value)} />
                <button className="ghost" onClick={() => removeBullet(i, bi)}>×</button>
              </div>
            ))}
            <button className="ghost" onClick={() => addBullet(i)}>+ Add bullet</button>
          </div>
          <div className="entry-actions">
            <button className="danger" onClick={() => remove(i)}>Remove entry</button>
          </div>
        </div>
      ))}
    </div>
  )
}
