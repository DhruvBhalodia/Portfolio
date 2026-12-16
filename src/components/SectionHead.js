import React from "react"
import Reveal from "./Reveal"

const SectionHead = ({ eyebrow, title, lead }) => (
  <Reveal className="head">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {lead && <p className="lead">{lead}</p>}
  </Reveal>
)

export default SectionHead
