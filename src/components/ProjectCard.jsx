
import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ id, title, tags, summary, hero, link }){
  return (
    <article className="card">
      <div className="card-thumb">
        <div className="thumb-placeholder">{hero ? <img src={hero} alt={title} style={{height:'100%', width:'100%', objectFit:'cover', borderRadius:8}}/> : '3D'}</div>
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        <p>{summary}</p>
        <div className="tags">{tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
        <div style={{display:'flex', gap:12, marginTop:10}}>
          <Link to={`/case/${id}`} className="link">Read Case Study →</Link>
          {link && <a href={link} className="link" target="_blank" rel="noreferrer">Repo ↗</a>}
        </div>
      </div>
    </article>
  )
}
