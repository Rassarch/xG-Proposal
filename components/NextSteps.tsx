import Reveal from './Reveal'

const steps = [
  {
    num: '01',
    title: 'Review & pilih caption',
    desc: 'Pilih satu opsi caption per slide yang paling sesuai tone dan platform target. Tandai yang perlu disesuaikan.',
    deadline: 'Deadline: 2–3 hari kerja',
    delay: 0,
  },
  {
    num: '02',
    title: 'Finalisasi desain slide',
    desc: 'Sesuaikan visual setiap slide dengan panduan design system. Pastikan hierarki, warna, dan tipografi konsisten.',
    deadline: 'Estimasi: 3–5 hari kerja',
    delay: 100,
  },
  {
    num: '03',
    title: 'Approval & publish',
    desc: 'Final review bersama, konfirmasi jadwal posting, dan tentukan strategi engagement untuk hari pertama publish.',
    deadline: 'Max 2 ronde revisi dalam scope',
    delay: 200,
  },
]

export default function NextSteps() {
  return (
    <section id="next" className="py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-3">
          <span className="inline-flex items-center gap-2 text-lime text-[10px] font-semibold tracking-[0.14em] uppercase">
            <span className="w-6 h-px bg-lime inline-block" />Selanjutnya
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(28px,5vw,48px)' }}>
            Next <span className="text-gradient">Steps</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-muted-2 text-sm md:text-base max-w-lg leading-relaxed mb-12">
            Tiga hal yang perlu dilakukan setelah proposal ini direview.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map(s => (
            <Reveal key={s.num} delay={s.delay}>
              <div className="card-hover bg-navy-card border border-navy-border rounded-2xl p-6 relative overflow-hidden h-full flex flex-col">
                <div className="absolute top-4 right-5 font-display font-bold text-lime opacity-10 text-6xl leading-none select-none">
                  {s.num}
                </div>
                <div className="font-display font-semibold text-white text-lg mb-3">{s.title}</div>
                <p className="text-muted-2 text-sm leading-relaxed mb-4 flex-1">{s.desc}</p>
                <div className="text-lime text-xs font-semibold">{s.deadline}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
