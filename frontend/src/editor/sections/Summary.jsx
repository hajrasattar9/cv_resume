export default function Summary({ value, onChange }) {
  return (
    <div className="section-card">
      <header><h2>Summary</h2></header>
      <textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="A short professional summary (2-4 sentences)…"
      />
    </div>
  )
}
