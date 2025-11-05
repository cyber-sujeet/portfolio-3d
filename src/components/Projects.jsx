
import React from 'react'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Projects(){
  return (
    <section className="page projects">
      <h2>Projects & Case Studies</h2>
      <div className="grid">
        {projects.map(p => <ProjectCard key={p.id} {...p} />)}
      </div>
    </section>
  )
}
