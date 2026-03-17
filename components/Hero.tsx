'use client'
import { useEffect, useRef } from 'react'

const stats = [
  { num: '7',    label: 'Slide' },
  { num: 'AIDA', label: 'Framework' },
  { num: '21',   label: 'Opsi Caption' },
  { num: 'xG',   label: 'Topik' },
]

export default function Hero() {
  const tagRef   = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subRef   = useRef<HTMLParagraphElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = [
      { el: tagRef.current,   delay: 0 },
      { el: titleRef.current, delay: 120 },
      { el: subRef.current,   delay: 240 },
      { el: statsRef.current, delay: 380 },
    ]
    els.forEach(({ el, delay }) => {
      if (!el) return
      el.style.opacity = '0'
      el.style.transform = 'translateY(20px)'
      setTimeout(() => {
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, delay + 80)
    })
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-5 md:px-8 text-center relative overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 600px 600px at 50% 50%, rgba(198,241,53,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Tag */}
      <div
        ref={tagRef}
        className="inline-flex items-center gap-2 text-lime text-[11px] font-semibold tracking-[0.14em] uppercase border border-lime/25 bg-lime/5 px-4 py-2 rounded-full mb-8"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-lime pulse-dot" />
        Proposal Konten Carousel
      </div>

      {/* Title */}
      <h1
        ref={titleRef}
        className="font-display font-bold leading-[0.92] mb-6"
        style={{ fontSize: 'clamp(52px, 13vw, 108px)' }}
      >
        <span className="text-outline block">Mengupas</span>
        <span className="text-gradient block">Expected</span>
        <span className="text-white block">Goals</span>
      </h1>

      <p
        ref={subRef}
        className="text-muted-2 text-sm md:text-base max-w-md leading-relaxed mb-10"
      >
        Konsep carousel edukatif tentang xG — dari hook yang stop the scroll sampai CTA yang convert.
      </p>

      {/* Stats */}
      <div ref={statsRef} className="flex items-center gap-5 md:gap-8">
        {stats.map((s, i) => (
          <div key={s.label} className="flex items-center gap-5 md:gap-8">
            <div className="text-center">
              <div className="font-display font-bold text-lime text-2xl md:text-3xl">{s.num}</div>
              <div className="text-muted-3 text-[10px] mt-0.5 uppercase tracking-wider">{s.label}</div>
            </div>
            {i < stats.length - 1 && <div className="w-px h-8 bg-navy-border" />}
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-3 text-[9px] tracking-[0.2em] uppercase">
        <div className="w-px h-10 bg-gradient-to-b from-lime to-transparent scroll-line-anim" />
        Scroll
      </div>
    </section>
  )
}
