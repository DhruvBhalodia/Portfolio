import React from "react"
import Reveal from "./Reveal"
import SectionHead from "./SectionHead"
import { Checks } from "./Lists"

const jobs = [
  {
    when: "May 2026 to present",
    company: "Trixon Tech Solutions",
    role: "Software Engineer and Team Leader, Surat",
    points: [
      "Lead a team building full-stack features and machine learning models.",
      "Built FastAPI and React services, set up CI/CD and deployed on AWS.",
      "Built a U-Net segmentation model that replaced manual textile inspection, reaching 79% IoU against about 40% for the earlier classical approach.",
    ],
  },
  {
    when: "Dec 2025 to Apr 2026",
    company: "INAI Worlds",
    role: "AI/ML Intern",
    points: [
      "Fine-tuned a YOLO model on 250 microscopy images, raising cell detection from 19% to 82% mAP.",
      "Built the backend APIs connecting that model to a customer-facing healthcare diagnostics app.",
    ],
  },
  {
    when: "May to Jul 2025",
    company: "Sphere Techlabs",
    role: "Full Stack Developer Intern, Surat",
    points: [
      "Built MERN applications supporting more than 10,000 registered users.",
      "Cut page load time by 35% by optimizing the React front end.",
    ],
  },
  {
    when: "Jan to Mar 2025",
    company: "Tilva ArtSoft",
    role: "Data Scientist Intern, remote",
    points: [
      "Built a Gujarati, Hindi and English text classifier with 90.85% accuracy on noisy product listings.",
      "Automated categorization, cutting manual moderation by 70%.",
    ],
  },
]

const Experience = () => (
  <section className="section band" id="experience">
    <div className="container">
      <SectionHead eyebrow="Experience" title="Where I’ve done this work" />
      <ol className="jobs">
        {jobs.map((job) => (
          <Reveal as="li" className="job" key={job.company}>
            <p className="job__when">{job.when}</p>
            <div>
              <h3>{job.company}</h3>
              <p className="sub">{job.role}</p>
              <Checks items={job.points} />
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
)

export default Experience
