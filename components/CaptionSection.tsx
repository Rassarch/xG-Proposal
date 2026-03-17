'use client'
import { useState } from 'react'
import { CAPTIONS, type Caption } from '../app/data'
import Reveal from './Reveal'

const TABS = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4', 'Slide 5', 'Slide 6', 'Slide 7']

const labelColorMap: Record<string, string> = {
  lime:   'bg-lime/10 text-lime',
  orange: 'bg-orange-500/10 text-accent-orange',
  yellow: 'bg-yellow-500/10 text-accent-yellow',
  blue:   'bg-blue-500/10 text-accent-blue',
  muted:  'bg-muted-1/10 text-muted-1',
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handle = async () => {
    try {
      await navigator.clipboard.writeText(text.trim())
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text.trim()
      ta.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(ta)
      ta.focus(); ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handle}
      className={`flex items-center gap-2 text-xs border rounded-xl px-3 py-2 transition-all mt-3 ${
        copied
          ? 'text-lime border-lime/30 bg-lime/5'
          : 'text-muted-3 border-navy-border bg-navy hover:text-lime hover:border-lime/30'
      }`}
    >
      {copied ? (
        <>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Tersalin!
        </>
      ) : (
        <>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
            <rect x="1" y="3" width="7" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <path d="M4 1h6a1 1 0 011 1v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Salin caption
        </>
      )}
    </button>
  )
}

function CaptionCard({ cap }: { cap: Caption }) {
  return (
    <div className={`card-hover bg-navy-card rounded-2xl p-5 flex flex-col h-full border ${cap.recommended ? 'border-lime/20' : 'border-navy-border'} relative`}>
      {cap.recommended && (
        <div className="absolute top-3 right-3 text-[9px] bg-lime text-navy font-bold px-2 py-0.5 rounded-full">
          ⭐ Rekomen
        </div>
      )}
      <span className={`inline-block text-[10px] font-semibold px-3 py-1 rounded-full mb-4 w-fit ${labelColorMap[cap.labelColor]}`}>
        {cap.label}
      </span>
      <p className={`text-muted-1 text-sm leading-relaxed border-l-2 pl-4 mb-4 whitespace-pre-wrap flex-1 ${cap.borderColor}`}>
        {cap.text}
      </p>
      <p className="text-muted-3 text-xs">{cap.note}</p>
      <CopyButton text={cap.text} />
    </div>
  )
}

export default function CaptionSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="caption" className="py-20 md:py-28 bg-navy-mid">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="mb-3">
          <span className="inline-flex items-center gap-2 text-lime text-[10px] font-semibold tracking-[0.14em] uppercase">
            <span className="w-6 h-px bg-lime inline-block" />Copy Deck
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(28px,5vw,48px)' }}>
            Caption <span className="text-gradient">Lengkap</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-muted-2 text-sm md:text-base max-w-lg leading-relaxed mb-8">
            3 opsi per slide dengan gaya berbeda. Pilih yang paling cocok dengan tone dan platform target.
          </p>
        </Reveal>

        {/* Tabs — horizontal scroll on mobile */}
        <div className="-mx-5 px-5 md:mx-0 md:px-0 overflow-x-auto touch-scroll mb-6">
          <div className="flex border-b border-navy-border min-w-max md:min-w-0">
            {TABS.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActive(i)}
                className={`cap-tab px-4 py-3 text-xs font-medium whitespace-nowrap transition-all ${
                  active === i ? 'active text-lime border-lime' : 'text-muted-3 hover:text-muted-1'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CAPTIONS[active].map((cap, i) => (
            <CaptionCard key={i} cap={cap} />
          ))}
        </div>
      </div>
    </section>
  )
}
