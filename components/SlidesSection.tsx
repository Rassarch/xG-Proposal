'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Reveal from './Reveal'

const SLIDES = [
  { num: 1, phase: 'Attention · Cover',  phaseColor: 'text-lime',          title: 'Hook: "10 vs 5 — Siapa yang lebih dominan?"',  src: '/slides/slide-1.jpg' },
  { num: 2, phase: 'Interest',           phaseColor: 'text-lime',          title: 'Masalah statistik biasa',                      src: '/slides/slide-2.jpg' },
  { num: 3, phase: 'Interest',           phaseColor: 'text-lime',          title: 'Definisi & cara kerja xG',                     src: '/slides/slide-3.jpg' },
  { num: 4, phase: 'Desire',             phaseColor: 'text-accent-orange', title: 'Contoh nyata: Kane vs Salah EPL 2019/20',      src: '/slides/slide-4.jpg' },
  { num: 5, phase: 'Desire',             phaseColor: 'text-accent-orange', title: 'Studi kasus tim: Liverpool comeback UCL 2019', src: '/slides/slide-5.jpg' },
  { num: 6, phase: 'Desire',             phaseColor: 'text-accent-orange', title: 'xG untuk kiper: PSxG & Kepa',                 src: '/slides/slide-6.jpg' },
  { num: 7, phase: 'Action · Penutup',   phaseColor: 'text-lime',          title: 'CTA + recap journey',                         src: '/slides/slide-7.jpg' },
]

export default function SlidesSection() {
  const swiperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let instance: any = null

    async function init() {
      const { Swiper }     = await import('swiper')
      const { Pagination } = await import('swiper/modules')
      if (!swiperRef.current) return
      instance = new Swiper(swiperRef.current, {
        modules: [Pagination],
        slidesPerView: 1.12,
        spaceBetween: 14,
        grabCursor: true,
        pagination: { el: '.swiper-pagination', clickable: true },
        breakpoints: {
          480:  { slidesPerView: 1.5,  spaceBetween: 16 },
          640:  { slidesPerView: 2.15, spaceBetween: 18 },
          900:  { slidesPerView: 3.1,  spaceBetween: 18 },
          1200: { slidesPerView: 4,    spaceBetween: 20 },
        },
      })
    }

    init()
    return () => { instance?.destroy?.(true, true) }
  }, [])

  return (
    <section id="slides" className="py-20 md:py-28 bg-navy-mid">
      <div className="max-w-6xl mx-auto">

        <div className="px-5 md:px-8 mb-3">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-lime text-[10px] font-semibold tracking-[0.14em] uppercase">
              <span className="w-6 h-px bg-lime inline-block" />
              Preview Konten
            </span>
          </Reveal>
        </div>
        <div className="px-5 md:px-8 mb-4">
          <Reveal delay={80}>
            <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(28px,5vw,48px)' }}>
              Struktur <span className="text-gradient">7 Slide</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={160} className="px-5 md:px-8 mb-10">
          <p className="text-muted-2 text-sm md:text-base max-w-lg leading-relaxed">
            Swipe untuk lihat semua slide. Setiap slide punya satu pesan utama — dirancang mobile-first.
          </p>
        </Reveal>

        <div ref={swiperRef} className="swiper px-5 md:px-8">
          <div className="swiper-wrapper pb-12">
            {SLIDES.map(({ num, phase, phaseColor, title, src }) => (
              <div key={num} className="swiper-slide">
                <div className="bg-navy-card border border-navy-border rounded-2xl overflow-hidden card-hover flex flex-col h-full group">

                  {/* Actual slide image — 9:16 */}
                  <div className="relative w-full overflow-hidden rounded-t-2xl" style={{ aspectRatio: '9/16' }}>
                    <Image
                      src={src}
                      alt={`Slide ${num} — ${title}`}
                      fill
                      sizes="(max-width: 480px) 90vw, (max-width: 640px) 65vw, (max-width: 900px) 45vw, 300px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      priority={num <= 2}
                    />
                    {/* Slide number badge */}
                    <div className="absolute top-3 right-3 bg-navy/70 backdrop-blur-sm border border-lime/30 rounded-lg px-2 py-1">
                      <span className="font-display font-bold text-lime text-[10px] tracking-wider">{num} / 7</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-4 border-t border-navy-border flex-shrink-0">
                    <div className={`${phaseColor} text-[9px] font-semibold tracking-widest uppercase mb-1`}>{phase}</div>
                    <div className="text-muted-1 text-xs font-medium leading-snug">{title}</div>
                  </div>

                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination" />
        </div>

      </div>
    </section>
  )
}
