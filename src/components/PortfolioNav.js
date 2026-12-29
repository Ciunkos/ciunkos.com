import React from 'react'

import './PortfolioNav.css'

const sections = [
  ['now', 'Current apps', 'Games, TV scenes and experiments'],
  ['tools', 'Free tools', 'Files, email and developer tools'],
  ['archive', 'Project archive', 'Windows Phone apps and screenshots']
]

const PortfolioNav = ({ onAppsPage = false }) => (
  <nav className="PortfolioNav" aria-label="Browse my work">
    {sections.map(([id, title, detail]) => (
      <a key={id} href={`${onAppsPage ? '' : '/apps'}#${id}`}>
        <strong>{title}</strong>
        <small>{detail}</small>
      </a>
    ))}
  </nav>
)

export default PortfolioNav
