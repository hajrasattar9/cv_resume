export default function PersonalInfo({ value, onChange }) {
  const v = value || {}
  function set(field, val) { onChange({ ...v, [field]: val }) }

  return (
    <div className="section-card">
      <header><h2>Personal info</h2></header>
      <div className="stack">
        <div className="row">
          <div>
            <label>Full name</label>
            <input value={v.full_name || ''} onChange={(e) => set('full_name', e.target.value)} />
          </div>
          <div>
            <label>Email</label>
            <input value={v.email || ''} onChange={(e) => set('email', e.target.value)} />
          </div>
        </div>
        <div className="row">
          <div>
            <label>Phone</label>
            <input value={v.phone || ''} onChange={(e) => set('phone', e.target.value)} />
          </div>
          <div>
            <label>City</label>
            <input value={v.city || ''} onChange={(e) => set('city', e.target.value)} />
          </div>
          <div>
            <label>Country</label>
            <input value={v.country || ''} onChange={(e) => set('country', e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  )
}
