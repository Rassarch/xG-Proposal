# Proposal Carousel xG

Website proposal interaktif untuk konten carousel **Mengupas Expected Goals (xG)**.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v3**
- **Swiper.js v11** — touch carousel 7 slide
- **GSAP 3** — hero animations

## Cara Jalankan Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dev server
npm run dev

# 3. Buka di browser
# http://localhost:3000
```

## Deploy ke Vercel (Cara Paling Mudah)

### Option A — Via Vercel CLI
```bash
npm install -g vercel
vercel
```
Ikuti promptnya, pilih framework Next.js, done!

### Option B — Via GitHub
1. Push project ini ke GitHub repo
2. Buka [vercel.com](https://vercel.com) → New Project
3. Import repo → Vercel auto-detect Next.js
4. Klik **Deploy** — selesai dalam ~60 detik

### Option C — Drag & Drop
1. Build dulu: `npm run build`
2. Drag folder `.next` ke [vercel.com/new](https://vercel.com/new)

## Struktur Project

```
xg-proposal/
├── app/
│   ├── globals.css       # Tailwind + custom styles + animations
│   ├── layout.tsx        # Root layout + metadata + viewport
│   ├── page.tsx          # Main page — assembles all sections
│   └── data.ts           # Semua data: slides, 21 caption (7×3)
├── components/
│   ├── Navbar.tsx         # Fixed nav + active link tracking
│   ├── Hero.tsx           # Hero section + staggered animations
│   ├── Reveal.tsx         # Reusable scroll reveal wrapper
│   ├── Framework.tsx      # AIDA framework section
│   ├── SlidesSection.tsx  # Swiper carousel 7 slide
│   ├── SlideVisuals.tsx   # Visual content per slide
│   ├── DesignSystem.tsx   # Palette, typography, rules
│   ├── CaptionSection.tsx # Tabs + copy button per caption
│   ├── NextSteps.tsx      # 3 next steps cards
│   └── Footer.tsx         # Footer + CTA button
├── public/               # Static assets (kosong, siap diisi)
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── vercel.json
```

## Kustomisasi

### Ganti nama klien
Edit `app/layout.tsx` → ubah `metadata.title` dan `metadata.description`.

### Ganti caption
Semua caption ada di `app/data.ts` dalam array `CAPTIONS`. Tinggal edit teksnya.

### Tambah slide baru
1. Tambah data di `app/data.ts` → array `SLIDES`
2. Buat komponen visual baru di `components/SlideVisuals.tsx`
3. Import dan tambahkan di `components/SlidesSection.tsx`

### Ganti warna
Edit `tailwind.config.js` → bagian `theme.extend.colors`.

## Mobile Optimizations

- `viewport-fit=cover` + `safe-area-inset-bottom` untuk iPhone notch
- `-webkit-tap-highlight-color: transparent` untuk Android
- Swiper dengan `slidesPerView: 1.15` — peek ke slide berikutnya
- Caption tabs horizontally scrollable tanpa scrollbar kelihatan
- `hover: none` media query — hover effects dimatiin di touchscreen
- Custom scrollbar hanya di desktop

## License

Dibuat untuk keperluan proposal klien. All rights reserved.
