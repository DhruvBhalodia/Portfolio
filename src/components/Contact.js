import React, { useState } from "react"
import Reveal from "./Reveal"
import { EMAIL, LINKEDIN } from "../links"

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch (e) {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section className="section cta" id="contact">
      <Reveal className="container">
        <h2>Tell me what you need</h2>
        <p className="lead">Send a few lines about what you want built or what’s broken. I’ll reply within one business day with questions or a quote.</p>
        <div className="actions">
          <a className="btn btn--primary btn--lg" href={`mailto:${EMAIL}?subject=Project%20inquiry`}>Email me <span className="arrow" aria-hidden="true">→</span></a>
          <a className="btn btn--ghost btn--lg" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Message on LinkedIn</a>
        </div>
        <div className="mail">
          <button type="button" onClick={copyEmail}>{EMAIL}</button>
          <p className="sub" aria-live="polite">{copied ? "Email address copied." : "Click the address to copy it."}</p>
        </div>
      </Reveal>
    </section>
  )
}

export default Contact
