import React from "react"
import Icon from "./Icon"

export const Checks = ({ items }) => (
  <ul className="checks">
    {items.map((item) => <li key={item}><Icon name="check" /><span>{item}</span></li>)}
  </ul>
)

export const Tags = ({ items }) => (
  <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
)
