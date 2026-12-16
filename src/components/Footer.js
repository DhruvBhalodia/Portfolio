import React from "react"
import { EMAIL, GITHUB, LINKEDIN, NPM } from "../links"

const Footer = () => (
  <footer className="foot">
    <div className="container">
      <p>© {new Date().getFullYear()} Dhruv Bhalodia</p>
      <ul>
        <li><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href={NPM} target="_blank" rel="noopener noreferrer">npm</a></li>
        <li><a href={`mailto:${EMAIL}`}>Email</a></li>
      </ul>
    </div>
  </footer>
)

export default Footer
