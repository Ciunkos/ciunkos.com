import React from 'react'

import './PortfolioNav.css'

const sections = [
  ['now', 'Current apps', 'AI video calls, games and TV scenes'],
  ['tools', 'Free tools', 'Files, email and developer tools'],
  ['archive', 'Project archive', 'PC games and Windows Phone apps']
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
