import React from "react"
import Icon from "./Icon"
import Reveal from "./Reveal"
import SectionHead from "./SectionHead"
import { Checks } from "./Lists"

const services = [
  {
    icon: "chat",
    title: "AI features and agents",
    text: "Chat assistants, document search and agents built into your product, with answers that cite their sources.",
    points: ["LLM APIs, retrieval (RAG) and reranking", "Multi-step agents with LangGraph and LangChain", "Checks that catch wrong or made-up answers"],
  },
  {
    icon: "code",
    title: "Backends and full-stack apps",
    text: "The APIs, databases and front ends your product runs on, built new or fixed.",
    points: ["APIs in FastAPI, Express and Spring Boot", "React front ends that load quickly", "PostgreSQL, MongoDB, MySQL and Redis"],
  },
  {
    icon: "cloud",
    title: "Deployment and DevOps",
    text: "Getting your code off a laptop and onto a server, with releases you can repeat.",
    points: ["Docker, Linux servers and AWS", "CI/CD pipelines for tests and releases", "Slow or failing deployments traced and fixed"],
  },
  {
    icon: "vision",
    title: "Custom machine learning",
    text: "Models trained on your images, text or records, delivered as an API your app can call.",
    points: ["Object detection and segmentation with YOLO and U-Net", "Text classification, including multilingual data", "PyTorch and TensorFlow, from data preparation to deployment"],
  },
]

const Services = () => (
  <section className="section band" id="services">
    <div className="container">
      <SectionHead eyebrow="Services" title="What I can build for you" lead="Pick one, or hand me a product that needs all four." />
      <div className="grid">
        {services.map((s, i) => (
          <Reveal as="article" className="card" index={i} key={s.title}>
            <div className="tile"><Icon name={s.icon} /></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Checks items={s.points} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export default Services
