import React from "react"
import Reveal from "./Reveal"
import { Tags } from "./Lists"
import { CODECHEF, LEETCODE, RESUME } from "../links"

const skills = [
  ["LLM applications", ["LangChain", "LangGraph"]],
  ["Backend and front end", ["Python", "TypeScript", "JavaScript", "Java", "FastAPI", "Node.js", "Express", "Spring Boot", "React"]],
  ["Data and infrastructure", ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Kafka", "AWS", "Docker", "Kubernetes", "Linux", "CI/CD"]],
  ["Deep learning and ML", ["PyTorch", "TensorFlow", "YOLO", "U-Net", "OpenCV", "scikit-learn", "Hugging Face"]],
]

const AboutMe = () => (
  <section className="section" id="about">
    <div className="container about">
      <Reveal>
        <p className="eyebrow">About</p>
        <h2>One engineer for the whole project</h2>
        <p>I build software end to end: the interface, the API, the AI feature or model, and the deployment. You can hand the whole project to one person instead of coordinating three.</p>
        <p>I lead a team at Trixon Tech, and before that I did three internships across AI, data and full-stack work. Deep learning is the area I know in most depth, so I can also help when an off-the-shelf model isn’t enough.</p>
        <p>You get a clear plan before I start, short written updates as I go, and code in your repository with a README your team can follow.</p>
        <p>I have a B.Tech in Computer Science and Engineering from IIIT Vadodara (2022 to 2026), where I was secretary of the Coding Club. I reached a 1949 rating on <a className="text-link" href={LEETCODE} target="_blank" rel="noopener noreferrer">LeetCode</a> and a peak of 1840 (4-star) on <a className="text-link" href={CODECHEF} target="_blank" rel="noopener noreferrer">CodeChef</a>.</p>
        <div className="actions"><a className="btn btn--ghost" href={RESUME} target="_blank" rel="noopener noreferrer">View resume (PDF)</a></div>
      </Reveal>
      <Reveal as="dl" className="skills">
        {skills.map(([group, items]) => <div key={group}><dt>{group}</dt><dd><Tags items={items} /></dd></div>)}
      </Reveal>
    </div>
  </section>
)

export default AboutMe
