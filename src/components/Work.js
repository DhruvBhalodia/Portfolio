import React from "react"
import Icon from "./Icon"
import Reveal from "./Reveal"
import SectionHead from "./SectionHead"
import { Checks, Tags } from "./Lists"
import { GITHUB, NPM } from "../links"

const projects = [
  {
    icon: "search",
    title: "Multi-agent research assistant",
    text: "Ask a question and six specialized agents search the web, rank the results, write a report and check it against the sources. If the quality score is too low, the search runs again.",
    points: ["Six-section reports with APA citations", "Compares sentences with sources to catch contradictions", "Filters weak results before they reach the LLM", "Runs on free-tier and local models"],
    tags: ["Python", "LangGraph", "LangChain", "Gemini", "Hugging Face"],
    repo: "Research-Agent",
  },
  {
    icon: "branch",
    title: "mlvc",
    text: "Git-style version control for machine learning models. It records the metrics, settings and dataset behind each version, so a team can compare models and trace what went to production.",
    points: ["Compares versions and flags precision-recall tradeoffs", "Warns when a new model falls outside its usual range", "Watches live data for drift and alerts in Slack", "Command line, REST API and React dashboard"],
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Kafka", "React"],
    repo: "Model-Version-Control",
  },
]

const Work = () => (
  <section className="section" id="work">
    <div className="container">
      <SectionHead eyebrow="Selected work" title="Projects you can inspect" lead="The code for all three is public, so you can judge my work before you write to me." />
      <Reveal as="article" className="card lead-card">
        <div>
          <h3>nodox-cli</h3>
          <p>API documentation for Express that works the moment you start the server. Add one line and every route appears in a live, interactive docs page, with no annotations or YAML to maintain.</p>
          <Checks items={["Finds request and response schemas with a 5-layer pipeline", "Reads Zod, Joi, yup and express-validator", "Exports OpenAPI 3.1", "160+ npm downloads in a week (December 2026)"]} />
          <Tags items={["JavaScript", "Node.js", "Express", "OpenAPI"]} />
          <div className="actions">
            <a className="btn btn--primary" href={`${GITHUB}/nodox-cli`} target="_blank" rel="noopener noreferrer">View on GitHub</a>
            <a className="btn btn--ghost" href={NPM} target="_blank" rel="noopener noreferrer">View on npm</a>
          </div>
        </div>
        <div className="window">
          <div className="window__bar"><i /><i /><i /><span>server.js</span></div>
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <pre tabIndex={0} role="region" aria-label="Example: adding nodox-cli to an Express server"><code>{`import express from 'express'
import nodox from 'nodox-cli'

const app = express()
app.use(express.json())
`}<mark>app.use(nodox(app))</mark>{`

app.get('/users', listUsers)
app.post('/users', createUser)
app.get('/users/:id', getUser)`}</code></pre>
          <ul className="routes" aria-label="Example of documented routes">
            <li><b>GET</b>/users<span>Documented</span></li>
            <li><b>POST</b>/users<span>Documented</span></li>
            <li><b>GET</b>/users/:id<span>Documented</span></li>
          </ul>
        </div>
      </Reveal>
      <div className="grid">
        {projects.map((p, i) => (
          <Reveal as="article" className="card" index={i} key={p.repo}>
            <div className="tile"><Icon name={p.icon} /></div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <Checks items={p.points} />
            <Tags items={p.tags} />
            <div className="card__foot">
              <a className="btn btn--ghost" href={`${GITHUB}/${p.repo}`} target="_blank" rel="noopener noreferrer">View on GitHub</a>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export default Work
