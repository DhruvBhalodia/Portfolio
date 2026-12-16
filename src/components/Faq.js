import React, { useState } from "react"
import Icon from "./Icon"
import Reveal from "./Reveal"
import SectionHead from "./SectionHead"

const questions = [
  ["What kind of projects do you take on?", "New products, APIs and backends, AI features for existing software, deployment and CI/CD setup, and fixes for things that are slow or broken. A small, well-defined task is a good way to start."],
  ["Can you work with our existing code?", "Yes. I read it first, tell you what I found and follow your conventions."],
  ["How do you charge?", "A fixed price per project, agreed in writing before I start. Longer or open-ended work can be billed hourly."],
  ["Do we need to get on a call?", "Only if you want one. I’m happy to talk the project through, and email or chat works too."],
  ["We have data but no model. Is that enough to start?", "Yes. Describe the data and what you want to predict or detect, and I can tell you what looks feasible before you commit to a build."],
  ["What should I put in my first email?", "What you want built or fixed, your deadline, your budget range, and a link to the product or code if you can share it."],
  ["Where are you based?", "Surat, India (UTC+5:30). My working day overlaps with European hours, and I can work in writing with teams further away."],
]

const Question = ({ id, question, answer }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq__item">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {question}<Icon name="chevron" />
      </button>
      <div className="faq__a" id={id}><div><p>{answer}</p></div></div>
    </div>
  )
}

const Faq = () => (
  <section className="section band" id="faq">
    <div className="container">
      <SectionHead eyebrow="Before you write" title="Questions you might have" />
      <Reveal className="faq">
        {questions.map(([q, a], i) => <Question key={q} id={`faq-${i + 1}`} question={q} answer={a} />)}
      </Reveal>
    </div>
  </section>
)

export default Faq
