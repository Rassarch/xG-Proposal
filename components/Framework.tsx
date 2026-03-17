import Reveal from './Reveal'

const phases = [
  {
    letter: 'A',
    title: 'Attention',
    desc: 'Hook yang bikin orang berhenti scroll. Pertanyaan provokatif yang jawabannya counter-intuitive.',
    slides: 'Slide 1',
    delay: 0,
  },
  {
    letter: 'I',
    title: 'Interest',
    desc: 'Bangun rasa penasaran. Perkenalkan masalah statistik biasa, lalu hadirkan xG sebagai solusi.',
    slides: 'Slide 2–3',
    delay: 100,
  },
  {
    letter: 'D',
    title: 'Desire',
    desc: 'Contoh nyata: Kane vs Salah, comeback Liverpool 2019, PSxG Kepa. Bikin mereka ngerasa "butuh ini."',
    slides: 'Slide 4–6',
    delay: 200,
  },
  {
    letter: 'A',
    title: 'Action',
    desc: 'CTA yang spesifik dan berkesan. Undangan untuk mulai nonton bola dengan cara baru.',
    slides: 'Slide 7',
    delay: 300,
  },
]

export default function Framework() {
  return (
    <section id="framework" className="py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-3">
          <span className="inline-flex items-center gap-2 text-lime text-[10px] font-semibold tracking-[0.14em] uppercase">
            <span className="w-6 h-px bg-lime inline-block" />
            Pendekatan Strategis
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(28px,5vw,48px)' }}>
            Framework <span className="text-gradient">AIDA</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-muted-2 text-sm md:text-base max-w-lg leading-relaxed mb-12">
            Setiap slide dirancang dengan tujuan spesifik — bukan sekadar scroll, tapi journey yang mengalir dari hook sampai konversi.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {phases.map(p => (
            <Reveal key={p.title} delay={p.delay}>
              <div className="card-hover bg-navy-card border border-navy-border rounded-2xl p-5 md:p-6 relative overflow-hidden group cursor-default h-full">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-lime scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="font-display font-bold text-lime opacity-15 text-5xl md:text-6xl leading-none mb-4">{p.letter}</div>
                <div className="font-display font-semibold text-white text-base md:text-lg mb-2">{p.title}</div>
                <p className="text-muted-3 text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-4 text-lime text-[9px] font-semibold tracking-widest uppercase">{p.slides}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
