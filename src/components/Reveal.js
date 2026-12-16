import React, { useEffect, useRef, useState } from "react"

// Fades its content in the first time it scrolls into view. `index` staggers items in a group.
const Reveal = ({ as: Tag = "div", className = "", index = 0, children }) => {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    }, { rootMargin: "0px 0px -40px 0px" })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`${className} reveal${shown ? " in" : ""}`.trim()} style={{ "--i": index }}>
      {children}
    </Tag>
  )
}

export default Reveal
