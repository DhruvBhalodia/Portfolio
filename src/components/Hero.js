import React from "react"
import Reveal from "./Reveal"
import photo from "../assets/dhruv.webp"
import { RESUME } from "../links"

const stats = [
  ["4,500+", "npm downloads in 2026"],
  ["10,000+", "users on apps I’ve worked on"],
  ["70%", "less manual moderation"],
]

const Hero = () => (
  <section className="hero" id="top">
    <div className="container hero__in">
      <Reveal>
        <p className="eyebrow">Freelance software and AI engineer</p>
        <h1>I build software products and add AI to existing ones.</h1>
        <p className="lead">I’m Dhruv, a full-stack engineer for startups, small teams and agencies. Send me a product to build, an AI feature to add, or an API or deployment that’s giving you trouble.</p>
        <div className="actions">
          <a className="btn btn--primary btn--lg" href={RESUME} download>Download resume</a>
          <a className="btn btn--ghost btn--lg" href="#work">See my work</a>
        </div>
      </Reveal>
      <Reveal className="id">
        <p className="id__top"><span className="pulse" />Available for new projects</p>
        <div className="portrait">
          <img src={photo} width="640" height="640" alt="Portrait of Dhruv Bhalodia" />
          <svg viewBox="0 0 216 216" aria-hidden="true">
            <circle cx="108" cy="108" r="103" />
            <circle className="draw" cx="108" cy="108" r="103" pathLength="100" />
          </svg>
        </div>
        <p className="id__name">Dhruv Bhalodia</p>
        <p className="id__role">Surat, India. Open to clients worldwide.</p>
        <dl className="stats">
          {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </Reveal>
    </div>
  </section>
)

export default Hero
