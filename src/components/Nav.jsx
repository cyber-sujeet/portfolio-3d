
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav(){
  const loc = useLocation()
  return (
    <nav className="nav">
      <div className="logo">CyberTalkHub</div>
      <ul>
        <li className={loc.pathname==='/'?'active':''}><Link to="/">Home</Link></li>
        <li className={loc.pathname==='/projects'?'active':''}><Link to="/projects">Projects</Link></li>
        <li className={loc.pathname==='/about'?'active':''}><Link to="/about">About</Link></li>
        <li className={loc.pathname==='/contact'?'active':''}><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
