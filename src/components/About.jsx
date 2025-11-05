
import React from 'react'

export default function About(){
  return (
    <section className="page about">
      <h2>About — Story</h2>
      <p>
        I operate at the intersection of secure software, growth marketing, and design.
        Formerly on the offensive side, I now apply that experience to ethical red teaming,
        product security, and resilient systems.
      </p>
      <div className="timeline">
        <div className="tl-item">
          <h4>2016 — Black‑Hat Phase</h4>
          <p>Learned offensive techniques. Crossed lines; learned what not to do.</p>
        </div>
        <div className="tl-item">
          <h4>2019 — Red Team & Defence</h4>
          <p>Switched to ethical hacking and defense, penetration testing and secure dev.</p>
        </div>
        <div className="tl-item">
          <h4>2022 — Product & Marketing</h4>
          <p>Built products, growth strategies, and design systems for scale.</p>
        </div>
        <div className="tl-item">
          <h4>2024—Now — Full‑Stack + Security</h4>
          <p>Deliver end‑to‑end systems with measurable impact and strong security posture.</p>
        </div>
      </div>
    </section>
  )
}
