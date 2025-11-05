
import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { exportCaseStudyPDF } from '../utils/pdf'

export default function CaseStudy(){
  const { id } = useParams()
  const data = projects.find(p => p.id === id)
  if(!data) return (
    <section className="page">
      <p>Case not found. <Link to="/projects" className="link">Back to projects</Link></p>
    </section>
  )

  return (
    <section className="page">
      <h2>{data.title}</h2>
      <p><strong>Summary:</strong> {data.summary}</p>
      <p><strong>Tags:</strong> {data.tags.join(', ')}</p>

      <h3>Highlights</h3>
      <ul>
        {data.bullets.map(b=> <li key={b}>{b}</li>)}
      </ul>

      <h3>Metrics</h3>
      <ul>
        {data.metrics.map(m=> <li key={m}>{m}</li>)}
      </ul>

      <div style={{display:'flex', gap:12, marginTop:14}}>
        <button className="btn" onClick={()=> exportCaseStudyPDF(data)}>Download PDF</button>
        {data.link && <a className="btn outline" target="_blank" rel="noreferrer" href={data.link}>Open Repo</a>}
        <Link className="btn outline" to="/projects">Back</Link>
      </div>
    </section>
  )
}
