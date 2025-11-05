
import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Landing from './components/Landing'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import CaseStudy from './components/CaseStudy'
import Scene from './components/Scene'

export default function App() {
  return (
    <div className="app">
      <Nav />
      <div className="canvas-wrap">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>

      <main className="content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/case/:id" element={<CaseStudy />} />
        </Routes>
      </main>
    </div>
  )
}
