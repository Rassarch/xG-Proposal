// Visual content for each slide thumbnail

export function Slide1Visual() {
  return (
    <div className="flex flex-col h-full">
      <div className="text-[9px] text-lime font-semibold tracking-widest uppercase mb-3">— Mengupas xG</div>
      <div className="font-display font-bold text-white leading-none" style={{ fontSize: 'clamp(32px,7vw,48px)' }}>
        10<span className="text-lime">vs</span>5?
      </div>
      <div className="inline-flex mt-3 text-[9px] border border-lime/40 text-muted-1 px-2 py-1 rounded-sm tracking-wide w-fit">
        Siapa yang lebih dominan?
      </div>
      <div className="mt-auto">
        <div className="flex gap-2 text-[8px] text-muted-3 mt-4">
          <span>— 7 dari luar kotak</span>
          <span className="ml-auto">5 dari dalam kotak —</span>
        </div>
        <div className="mt-2 rounded-lg bg-lime/8 border border-lime/15 h-10 flex items-center justify-center">
          <span className="text-[8px] text-muted-3">📸 Foto lapangan</span>
        </div>
      </div>
    </div>
  )
}

export function Slide2Visual() {
  return (
    <div className="flex flex-col h-full">
      <div className="font-display font-bold text-white text-sm mb-4">Siapa yang lebih berbahaya?</div>
      <div className="grid grid-cols-2 gap-2 flex-1">
        <div className="bg-lime/8 border border-lime/20 rounded-xl p-3 flex flex-col items-center justify-center">
          <div className="font-display font-bold text-white text-xl mb-1">10</div>
          <div className="text-[8px] text-muted-3 text-center">7 dari luar kotak</div>
          <div className="mt-2 text-[9px] font-bold text-muted-2">Pemain A</div>
        </div>
        <div className="bg-lime/15 border border-lime/40 rounded-xl p-3 flex flex-col items-center justify-center">
          <div className="font-display font-bold text-lime text-xl mb-1">5</div>
          <div className="text-[8px] text-lime/70 text-center">5 dari dalam kotak</div>
          <div className="mt-2 text-[9px] font-bold text-lime">Pemain B</div>
        </div>
      </div>
    </div>
  )
}

export function Slide3Visual() {
  const segs = [
    { label: '0.0', bg: '#1C2F42', textColor: '#637560' },
    { label: '0.2', bg: '#2E5C3A', textColor: '#0A1628' },
    { label: '0.4', bg: '#4A7C3A', textColor: '#0A1628' },
    { label: '0.6', bg: '#7AAF2A', textColor: '#0A1628' },
    { label: '0.8', bg: '#A8D42A', textColor: '#0A1628' },
    { label: '1.0', bg: '#C6F135', textColor: '#0A1628' },
  ]
  const chips = ['Jarak ke gawang', 'Sudut tembakan', 'Kepala / kaki', 'Tipe umpan', '300rb+ data']
  return (
    <div className="flex flex-col h-full">
      <div className="font-display font-bold text-white text-sm mb-4">Apa itu Expected Goals?</div>
      <div className="flex rounded-full overflow-hidden h-6 mb-2">
        {segs.map(s => (
          <div key={s.label} className="flex-1 flex items-center justify-center text-[7px] font-bold" style={{ background: s.bg, color: s.textColor }}>
            {s.label}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[8px] text-muted-3 mb-4">
        <span>Mustahil gol</span><span>Pasti gol</span>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {chips.map((c, i) => (
          <span key={c} className={`text-[9px] px-2 py-1 rounded-full border ${i === 4 ? 'bg-lime/10 border-lime/25 text-lime' : 'bg-navy-mid border-navy-border text-muted-2'}`}>{c}</span>
        ))}
      </div>
    </div>
  )
}

const players = [
  { name: 'H. Kane',     gol: '18 gol', xg: 'xG: 10.5', goalW: 90, xgW: 52, diff: '+7.5', diffColor: '#C6F135' },
  { name: 'Mo Salah',    gol: '19 gol', xg: 'xG: 19.4', goalW: 95, xgW: 97, diff: '-0.4',  diffColor: '#637560' },
  { name: 'Aubameyang',  gol: '22 gol', xg: 'xG: 15.8', goalW: 100, xgW: 72, diff: '+6.2', diffColor: '#C6F135' },
]

export function Slide4Visual() {
  return (
    <div className="flex flex-col h-full">
      <div className="font-display font-bold text-white text-sm mb-4">2 Striker, 2 cerita berbeda</div>
      <div className="flex flex-col gap-3 flex-1">
        {players.map(p => (
          <div key={p.name}>
            <div className="flex justify-between text-[9px] mb-1">
              <span className="text-muted-2">{p.name}</span>
              <span className="font-bold font-display" style={{ color: p.diffColor }}>{p.diff}</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="h-1.5 bg-navy-mid rounded-full overflow-hidden">
                <div className="bar-fill h-full rounded-full bg-white" style={{ width: `${p.goalW}%` }} data-w={p.goalW} />
              </div>
              <div className="h-1.5 bg-navy-mid rounded-full overflow-hidden">
                <div className="bar-fill h-full rounded-full bg-navy-border" style={{ width: `${p.xgW}%` }} data-w={p.xgW} />
              </div>
            </div>
            <div className="flex justify-between text-[8px] mt-1 text-muted-3"><span>{p.gol}</span><span>{p.xg}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Slide5Visual() {
  return (
    <div className="flex flex-col h-full">
      <div className="font-display font-bold text-white text-sm mb-4">Liverpool comeback 2019</div>
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-navy-mid rounded-xl p-3">
          <div className="text-[8px] text-muted-3 uppercase tracking-wider mb-2">Leg 1</div>
          <div className="font-display font-bold text-white text-2xl mb-1">3–0</div>
          <div className="text-[8px] text-muted-3">Barca vs LFC</div>
          <div className="mt-2 flex flex-col gap-1">
            {[{ t: 'Barca', v: '2.3', w: '100%', c: '#A50044', tc: '#ff6b9d' }, { t: 'LFC', v: '1.6', w: '70%', c: '#E63946', tc: '#E63946' }].map(r => (
              <div key={r.t}>
                <div className="flex justify-between text-[8px] mb-0.5"><span className="text-muted-3">{r.t}</span><span className="font-bold" style={{ color: r.tc }}>{r.v}</span></div>
                <div className="h-1 bg-navy rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: r.w, background: r.c }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-lime/8 border border-lime/25 rounded-xl p-3">
          <div className="text-[8px] text-lime uppercase tracking-wider mb-2">Leg 2</div>
          <div className="font-display font-bold text-lime text-2xl mb-1">4–0</div>
          <div className="text-[8px] text-muted-3">LFC vs Barca</div>
          <div className="mt-2 flex flex-col gap-1">
            {[{ t: 'LFC', v: '1.6', w: '70%', c: '#E63946', tc: '#E63946' }, { t: 'Barca', v: '1.0', w: '43%', c: '#A50044', tc: '#ff6b9d' }].map(r => (
              <div key={r.t}>
                <div className="flex justify-between text-[8px] mb-0.5"><span className="text-muted-3">{r.t}</span><span className="font-bold" style={{ color: r.tc }}>{r.v}</span></div>
                <div className="h-1 bg-navy rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: r.w, background: r.c }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-auto bg-lime/8 border border-lime/15 rounded-xl p-3">
        <div className="text-lime text-[9px] font-semibold">✦ Selisih xG leg 1 cuma 0.7 — bukan jurang yang dalam.</div>
      </div>
    </div>
  )
}

export function Slide6Visual() {
  const keepers = [
    { name: 'Ederson', club: 'Man City · Terbaik',  val: '−5.1', style: { bg: 'rgba(198,241,53,0.08)', border: 'rgba(198,241,53,0.2)',  color: '#C6F135' } },
    { name: 'Alisson', club: 'Liverpool · Elite',    val: '−4.2', style: { bg: 'rgba(198,241,53,0.05)', border: 'rgba(198,241,53,0.1)',  color: '#C6F135' } },
    { name: 'Kepa',    club: 'Chelsea · Terburuk EPL', val: '+7.8', style: { bg: 'rgba(230,57,70,0.08)', border: 'rgba(230,57,70,0.25)', color: '#E63946' } },
  ]
  return (
    <div className="flex flex-col h-full">
      <div className="font-display font-bold text-white text-sm mb-1">PSxG — xG untuk kiper</div>
      <div className="text-[9px] text-muted-3 mb-4">Lebih jujur dari clean sheet</div>
      <div className="flex flex-col gap-2 flex-1">
        {keepers.map(k => (
          <div key={k.name} className="flex items-center justify-between rounded-xl px-3 py-2.5 border" style={{ background: k.style.bg, borderColor: k.style.border }}>
            <div>
              <div className="text-[9px] text-muted-3">{k.name}</div>
              <div className="text-[8px]" style={{ color: k.style.color + '99' }}>{k.club}</div>
            </div>
            <div className="font-display font-bold text-lg" style={{ color: k.style.color }}>{k.val}</div>
          </div>
        ))}
        <div className="mt-auto bg-navy-mid rounded-xl p-3 border border-navy-border">
          <div className="text-[9px] text-muted-2">Selisih Ederson vs Kepa:</div>
          <div className="font-display font-bold text-accent-red text-base">12.9 gol</div>
          <div className="text-[8px] text-muted-3">dalam satu musim</div>
        </div>
      </div>
    </div>
  )
}

export function Slide7Visual() {
  const recap = [
    { v: 'xG',   l: 'Kualitas peluang' },
    { v: '+7.5', l: 'Kane overperform' },
    { v: '0.7',  l: 'Selisih xG LFC' },
    { v: 'PSxG', l: 'xG untuk kiper' },
  ]
  return (
    <div className="flex flex-col h-full">
      <div className="font-display font-bold text-lime text-xl mb-1">xG bukan segalanya.</div>
      <div className="text-muted-2 text-[11px] mb-6">Tapi tanpanya, analisis kamu kurang tajam.</div>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {recap.map(r => (
          <div key={r.v} className="bg-lime/8 rounded-xl p-3 text-center">
            <div className="font-display font-bold text-lime text-lg">{r.v}</div>
            <div className="text-[8px] text-muted-3 mt-0.5">{r.l}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto text-[9px] text-muted-3 border-t border-navy-border pt-3">
        Cek xG tim favoritmu di <span className="text-lime font-semibold">fbref.com</span>
      </div>
    </div>
  )
}
