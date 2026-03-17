'use client'
import { useEffect, useState } from 'react'

const links = [
  { href: '#framework', label: 'Framework' },
  { href: '#slides',    label: 'Slides' },
  { href: '#design',    label: 'Design' },
  { href: '#caption',   label: 'Caption' },
  { href: '#next',      label: 'Next Steps' },
]

export default function Navbar() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-blur bg-navy/80 border-b border-navy-border">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
        <span className="font-display font-bold text-lime text-sm md:text-base tracking-wider">
          xG CAROUSEL
        </span>
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-xs tracking-widest uppercase transition-colors ${
                active === l.href.slice(1) ? 'text-lime' : 'text-muted-2 hover:text-lime'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
        <span className="text-[10px] font-semibold text-lime border border-lime/30 bg-lime/5 px-3 py-1.5 rounded-full tracking-wider">
          Proposal v1.0
        </span>
      </div>
    </nav>
  )
}
