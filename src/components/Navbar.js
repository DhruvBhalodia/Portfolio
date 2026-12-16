import React, { useEffect, useRef, useState } from "react"
import Icon from "./Icon"

const sections = [
  ["services", "Services"],
  ["work", "Work"],
  ["experience", "Experience"],
  ["about", "About"],
  ["contact", "Contact"],
]

const toggleTheme = () => {
  const root = document.documentElement
  const next = root.dataset.theme === "dark" ? "light" : "dark"
  root.dataset.theme = next
  try { localStorage.setItem("theme", next) } catch (e) { /* applies to this visit only */ }
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const nav = useRef(null)
  const burger = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Highlight the section in view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: "-45% 0px -54% 0px" })
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu on Escape or a tap outside it
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); burger.current.focus() }
    }
    const onClick = (e) => { if (!nav.current.contains(e.target)) setOpen(false) }
    document.addEventListener("keydown", onKey)
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("click", onClick)
    }
  }, [open])

  return (
    <header ref={nav} className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="container nav__in">
        <a className="brand" href="#top">Dhruv Bhalodia</a>
        <nav className="nav__links" id="menu" aria-label="Main">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <button className="theme" type="button" aria-label="Switch between light and dark mode" onClick={toggleTheme}>
          <Icon name="moon" className="moon" />
          <Icon name="sun" className="sun" />
        </button>
        <a className="btn btn--primary" href="#contact">Hire me</a>
        <button ref={burger} className="burger" type="button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
