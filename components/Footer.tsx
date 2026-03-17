"use client";

export default function Footer() {
  return (
    <footer className="border-t border-navy-border safe-bottom">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="font-display font-bold text-lime text-2xl mb-1">xG CAROUSEL</div>
          <div className="text-muted-3 text-sm">Proposal v1.0 · Mengupas Expected Goals</div>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3">
          <button
            onClick={() => alert('Silakan hubungi untuk konfirmasi!')}
            className="inline-flex items-center gap-2 bg-lime text-navy font-display font-bold text-sm px-6 py-3.5 rounded-full hover:opacity-90 active:scale-95 transition-all"
          >
            Setuju & lanjut
            <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="text-muted-3 text-xs">Ada pertanyaan? Hubungi langsung untuk diskusi.</div>
        </div>
      </div>
    </footer>
  )
}
