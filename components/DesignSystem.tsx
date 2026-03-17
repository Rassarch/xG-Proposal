import Reveal from './Reveal'

const palette = [
  { bg: '#C6F135', label: 'Primary',  text: '#0A1628', border: false },
  { bg: '#0A1628', label: 'Navy',     text: '#637560', border: true  },
  { bg: '#1A2840', label: 'Card',     text: '#637560', border: false },
  { bg: '#F4F8EE', label: 'White',    text: '#0A1628', border: false },
  { bg: '#FF6B35', label: 'Orange',   text: '#fff',    border: false },
  { bg: '#FFD166', label: 'Yellow',   text: '#0A1628', border: false },
]

const typeScale = [
  { sample: 'xG = 0.72',          size: '28px',  weight: '700', spec: 'Familjen Grotesk 700 · Display/Stat' },
  { sample: 'Bukan soal jumlah',  size: '17px',  weight: '600', spec: 'Familjen Grotesk 600 · Headline'     },
  { sample: 'Tapi seberapa bagus', size: '14px', weight: '500', spec: 'DM Sans 500 · Subheading'            },
  { sample: 'xG dihitung dari...', size: '12px', weight: '400', spec: 'DM Sans 400 · Body/Caption'          },
]

const spacing = [4, 8, 12, 16, 24, 32, 48]
const radii = [
  { r: '4px',   label: '4px\ntag' },
  { r: '8px',   label: '8px\ncard sm' },
  { r: '12px',  label: '12px\ncard' },
  { r: '16px',  label: '16px\nslide' },
  { r: '999px', label: 'pill' },
]

const rules = [
  { ok: true,  text: '1 slide = 1 pesan utama. Tidak lebih.' },
  { ok: true,  text: 'Angka xG selalu besar & bold — itu hero visual.' },
  { ok: true,  text: 'Lime green untuk data penting saja — jangan overpakai.' },
  { ok: false, text: 'Jangan teks di bawah 12px — tidak terbaca di HP.' },
  { ok: false, text: 'Jangan lebih dari 3 warna dalam 1 slide.' },
  { ok: false, text: 'Jangan paragraph panjang — potong jadi poin pendek.' },
]

export default function DesignSystem() {
  return (
    <section id="design" className="py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-3">
          <span className="inline-flex items-center gap-2 text-lime text-[10px] font-semibold tracking-[0.14em] uppercase">
            <span className="w-6 h-px bg-lime inline-block" />Panduan Visual
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(28px,5vw,48px)' }}>
            Design <span className="text-gradient">System</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-muted-2 text-sm md:text-base max-w-lg leading-relaxed mb-12">
            Semua elemen visual sudah didefinisikan. Tinggal ikuti panduan ini untuk konsistensi di setiap slide.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Palette */}
          <Reveal>
            <div className="card-hover bg-navy-card border border-navy-border rounded-2xl p-5 md:p-6 h-full">
              <div className="text-muted-3 text-[10px] font-semibold tracking-widest uppercase mb-4">Color Palette</div>
              <div className="flex gap-2 mb-4">
                {palette.map(p => (
                  <div key={p.label} className="flex-1 h-12 rounded-xl flex items-end p-2" style={{ background: p.bg, border: p.border ? '1px solid #243550' : undefined }}>
                    <span className="text-[8px] font-bold" style={{ color: p.text }}>{p.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-muted-3 text-xs leading-relaxed">
                <span className="text-lime font-semibold">Lime Green</span> = hero color, data penting.{' '}
                <span className="text-accent-orange font-semibold">Orange</span> = anomali, selisih.{' '}
                <span className="text-muted-1 font-semibold">Navy</span> = base semua slide.
              </p>
            </div>
          </Reveal>

          {/* Typography */}
          <Reveal delay={100}>
            <div className="card-hover bg-navy-card border border-navy-border rounded-2xl p-5 md:p-6 h-full">
              <div className="text-muted-3 text-[10px] font-semibold tracking-widest uppercase mb-4">Typography</div>
              <div className="space-y-3">
                {typeScale.map((t, i) => (
                  <div key={i} className={`flex items-baseline justify-between ${i < typeScale.length - 1 ? 'pb-3 border-b border-navy-border' : ''}`}>
                    <span className="font-display text-white" style={{ fontSize: t.size, fontWeight: t.weight }}>{t.sample}</span>
                    <span className="text-[9px] text-muted-3 text-right shrink-0 ml-2 leading-tight">{t.spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Golden Rules */}
          <Reveal>
            <div className="card-hover bg-navy-card border border-navy-border rounded-2xl p-5 md:p-6 h-full">
              <div className="text-muted-3 text-[10px] font-semibold tracking-widest uppercase mb-4">Golden Rules</div>
              <div className="space-y-3">
                {rules.map((r, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className={`font-bold text-base flex-shrink-0 ${r.ok ? 'text-lime' : 'text-accent-orange'}`}>{r.ok ? '✓' : '✗'}</span>
                    <span className="text-muted-1 text-sm">{r.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Spacing & Radius */}
          <Reveal delay={100}>
            <div className="card-hover bg-navy-card border border-navy-border rounded-2xl p-5 md:p-6 h-full">
              <div className="text-muted-3 text-[10px] font-semibold tracking-widest uppercase mb-4">Spacing & Radius</div>
              <div className="flex items-end gap-2 mb-6">
                {spacing.map(s => (
                  <div key={s} className="flex flex-col items-center gap-1">
                    <div className="w-5 rounded-sm" style={{ height: s, background: `rgba(198,241,53,${0.35 + s * 0.007})` }} />
                    <div className="text-[8px] text-muted-3 font-mono">{s}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 items-end flex-wrap">
                {radii.map(r => (
                  <div key={r.r} className="flex flex-col items-center gap-1">
                    <div className="w-9 h-9 bg-navy-mid border border-lime/30" style={{ borderRadius: r.r }} />
                    <div className="text-[8px] text-muted-3 text-center whitespace-pre-line">{r.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
