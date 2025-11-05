
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Landing(){
  return (
    <section className="page landing">
      <motion.div className="glass" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:.6}}>
        <h1>Shivam / Sujeet — Full‑Stack Dev & Red Team</h1>
        <p className="subtitle">Developer • Red‑Teamer • Marketer • Designer</p>

        <p className="story">
          I build secure systems, craft growth engines, and design polished experiences. 
          Ex‑black‑hat insights now power ethical red team ops and resilient software.
        </p>

        <div className="cta">
          <Link to="/projects" className="btn">See Projects</Link>
          <Link to="/about" className="btn outline">My Story</Link>
          <Link to="/contact" className="btn outline">Hire Me</Link>
        </div>
      </motion.div>
    </section>
  )
}
