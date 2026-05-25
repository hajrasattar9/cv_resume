import { Link, useParams } from 'react-router-dom'

export default function ResumePreview() {
  const { id } = useParams()
  const previewSrc = `/api/resumes/${id}/preview`
  const pdfUrl = `/api/resumes/${id}/pdf`

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h1>Preview</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to={`/editor/${id}`}><button className="ghost">Back to editor</button></Link>
          <a href={pdfUrl}><button>Download PDF</button></a>
        </div>
      </div>
      <iframe className="preview-frame" src={previewSrc} title="Resume preview" />
    </div>
  )
}
