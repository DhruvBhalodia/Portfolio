import React from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Work from "./components/Work"
import Experience from "./components/Experience"
import AboutMe from "./components/AboutMe"
import Faq from "./components/Faq"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        <Experience />
        <AboutMe />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
