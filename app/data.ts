export const SLIDES = [
  {
    num: 1,
    phase: 'Attention · Cover',
    phaseColor: 'lime',
    title: 'Hook: "10 vs 5 — Siapa yang lebih dominan?"',
    headline: '10vs5?',
    headlineAccent: true,
    sub: 'Siapa yang lebih dominan?',
    tag: '— Mengupas xG',
  },
  {
    num: 2,
    phase: 'Interest',
    phaseColor: 'lime',
    title: 'Masalah statistik biasa',
    headline: 'Siapa yang lebih berbahaya?',
    tag: '— Jumlah tembakan itu menipu',
  },
  {
    num: 3,
    phase: 'Interest',
    phaseColor: 'lime',
    title: 'Definisi & cara kerja xG',
    headline: 'Apa itu Expected Goals?',
    tag: '— Definisi xG',
  },
  {
    num: 4,
    phase: 'Desire',
    phaseColor: 'orange',
    title: 'Contoh nyata: Kane vs Salah EPL 2019/20',
    headline: '2 Striker, 2 cerita berbeda',
    tag: '— Striker EPL 2019/20',
  },
  {
    num: 5,
    phase: 'Desire',
    phaseColor: 'orange',
    title: 'Studi kasus tim: Liverpool comeback UCL 2019',
    headline: 'Liverpool comeback 2019',
    tag: '— Studi kasus tim',
  },
  {
    num: 6,
    phase: 'Desire',
    phaseColor: 'orange',
    title: 'xG untuk kiper: PSxG & Kepa',
    headline: 'PSxG — xG untuk kiper',
    tag: '— xG untuk kiper',
  },
  {
    num: 7,
    phase: 'Action · Penutup',
    phaseColor: 'lime',
    title: 'CTA + recap journey',
    headline: 'xG bukan segalanya.',
    tag: '— Penutup',
  },
]

export type Caption = {
  label: string
  labelColor: 'lime' | 'orange' | 'yellow' | 'blue' | 'muted'
  borderColor: string
  text: string
  note: string
  recommended?: boolean
}

export const CAPTIONS: Caption[][] = [
  // Slide 1
  [
    {
      label: 'Opsi A — Pertanyaan provokatif',
      labelColor: 'lime',
      borderColor: 'border-lime',
      recommended: false,
      text: `Tim A: 10 tembakan.
Tim B: 5 tembakan.

Siapa yang lebih berbahaya?

Jawabannya bukan yang punya angka lebih besar.

Kenalan sama xG — statistik yang bikin kamu nonton bola dengan cara baru. 👇`,
      note: 'Swipe bait kuat karena jawabannya counter-intuitive. Cocok untuk IG.',
    },
    {
      label: 'Opsi B — Statement bold',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      text: `Statistik gol itu bohong.

Bukan soal berapa kali kamu tembak.
Tapi seberapa bagus posisimu saat menembak.

Ini yang para analis pakai tapi jarang dibahas:
Expected Goals (xG) 🧵`,
      note: 'Tone lebih berani. Cocok untuk Twitter/X atau LinkedIn.',
    },
    {
      label: 'Opsi C — Relatable scenario',
      labelColor: 'muted',
      borderColor: 'border-navy-border',
      text: `Pernah nonton bola sambil mikir:

"Kok bisa kalah padahal udah banyak shooting?"

Nah, itulah yang dijelasin sama xG.

Statistik sederhana yang bakal ubah cara kamu baca permainan. Swipe buat tau lebih lanjut →`,
      note: 'Paling casual dan hangat. Cocok untuk audience baru kenal analisis bola.',
    },
  ],
  // Slide 2
  [
    {
      label: 'Opsi A — Analogi sederhana',
      labelColor: 'lime',
      borderColor: 'border-lime',
      text: `Bayangin dua pemain:

Pemain A nembak 10 kali — tapi 7 dari luar kotak penalti.
Pemain B nembak 5 kali — tapi semua dari depan gawang.

Siapa yang lebih berbahaya?

Jawabannya jelas Pemain B.
Tapi statistik biasa nggak bisa nangkep itu.

Di sinilah xG masuk. 👇`,
      note: 'Analogi konkret, langsung ngerti. Cocok audience casual.',
    },
    {
      label: 'Opsi B — Data provocateur',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      text: `Statistik "jumlah tembakan" itu seperti ngukur produktivitas dari jumlah meeting.

Banyak belum tentu efektif.

Tembakan dari 30 meter dan dari titik putih — keduanya "1 shot" yang sama.

Padahal peluangnya beda jauh.
Itulah masalah yang xG coba selesaikan.`,
      note: 'Analogi dunia kerja. Bagus untuk LinkedIn.',
    },
    {
      label: 'Opsi C — Straight to the point',
      labelColor: 'muted',
      borderColor: 'border-navy-border',
      text: `Masalah dengan statistik tembakan biasa:

Semua tembakan dianggap sama.
Padahal jelas — tidak sama.

Jarak beda. Sudut beda. Situasi beda.

Tim bisa kalah meski punya lebih banyak tembakan.

Nah, xG hadir untuk ngukur kualitas itu.`,
      note: 'Paling langsung. Cocok audience yang familiar analisis bola.',
    },
  ],
  // Slide 3
  [
    {
      label: 'Opsi A — ELI5',
      labelColor: 'lime',
      borderColor: 'border-lime',
      text: `Jadi, apa itu xG?

xG = peluang sebuah tembakan jadi gol.
Dinyatakan dalam angka 0 sampai 1.

xG 0.9 → nyaris pasti gol.
xG 0.05 → kemungkinannya sangat kecil.

Dihitung dari: jarak, sudut, kepala/kaki, tipe umpan.
Dianalisis dari 300.000+ data tembakan.

Hasilnya? Satu angka yang ceritain kualitas peluang. 📊`,
      note: 'Paling mudah dicerna. Cocok untuk audience baru.',
    },
    {
      label: 'Opsi B — Analogi rapor',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      recommended: true,
      text: `Kalau gol itu nilainya, xG itu raportnya.

Setiap tembakan dapat "nilai" antara 0 dan 1.
Berdasarkan seberapa bagus posisi dan situasinya.

Tembakan dari titik putih? xG ~0.77.
Tembakan dari luar kotak sudut sempit? xG ~0.03.

Bukan tebak-tebakan.
Dihitung dari ratusan ribu data tembakan nyata.`,
      note: 'Angka konkret (0.77!) bikin makin kredibel. Rekomendasi utama.',
    },
    {
      label: 'Opsi C — Storytelling data',
      labelColor: 'muted',
      borderColor: 'border-navy-border',
      text: `Opta punya lebih dari 300.000 data tembakan.

Dari sana mereka tanya:
"Tembakan dengan situasi ini — berapa persen jadi gol?"

Hasilnya jadi angka xG.

Contoh: dari 20.000 tembakan serupa,
2.000 berbuah gol → xG = 0.10.

Sederhana tapi powerful.`,
      note: 'Pendekatan dari "dapur" datanya. Paling journalistic.',
    },
  ],
  // Slide 4
  [
    {
      label: 'Opsi A — Kane sebagai hero',
      labelColor: 'lime',
      borderColor: 'border-lime',
      text: `Harry Kane. 18 gol musim 2019/20.

Kedengarannya biasa — bukan top skor.
Tapi lihat xG-nya: cuma 10.5.

Artinya Kane mencetak 7.5 gol LEBIH BANYAK dari ekspektasi.

Tottenham nggak banyak kasih dia peluang bagus.
Tapi Kane tetap selesaikan hampir semua yang datang.

Itulah yang xG ungkap — siapa yang paling efisien.`,
      note: 'Kontras Kane paling dramatis (+7.5).',
    },
    {
      label: 'Opsi B — Dua karakter',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      recommended: true,
      text: `Dua striker. Dua cerita yang beda banget.

Mo Salah → 19 gol, xG 19.4.
Konsisten. Dapat peluang bagus, selesaikan dengan baik.

Harry Kane → 18 gol, xG cuma 10.5.
Kurang dapat peluang bagus — tapi tetap cetak 7.5 gol di atas ekspektasi.

Salah: efisien dari kualitas.
Kane: luar biasa dari keterbatasan.`,
      note: 'Dua karakter = recipe debat di komentar. Engagement naik!',
    },
    {
      label: 'Opsi C — Hook angka dulu',
      labelColor: 'yellow',
      borderColor: 'border-accent-yellow',
      text: `xG 10.5 tapi cetak 18 gol.

Itu angka Harry Kane musim 2019/20.

Selisih +7.5 — salah satu tertinggi di Liga Primer musim itu.

Bandingkan dengan Salah: 19 gol dari xG 19.4.
Hampir sempurna, nol pemborosan.

Dua gaya. Sama-sama elite.`,
      note: 'Buka dengan angka kontras langsung. Paling kuat untuk scroll cepat.',
    },
  ],
  // Slide 5
  [
    {
      label: 'Opsi A — Drama dulu',
      labelColor: 'lime',
      borderColor: 'border-lime',
      recommended: true,
      text: `Semi-final UCL 2019. Liverpool kalah 0–3 di Camp Nou.

Semua orang udah angkat tangan.

Tapi ada satu angka yang bilang hal berbeda.

xG Barcelona: 2.3
xG Liverpool: 1.6

Selisihnya cuma 0.7 — bukan jurang yang dalam.
Liverpool bermain jauh lebih baik dari yang skor ceritakan.

Leg kedua di Anfield? Liverpool menang 4–0.

Bukan keajaiban. xG sudah bisikkan itu dari awal.`,
      note: 'Buka dengan drama yang semua orang ingat. Paling cinematic.',
    },
    {
      label: 'Opsi B — xG sebagai "peramal"',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      text: `Kalau kamu lihat xG leg pertama waktu itu —
kamu nggak akan se-pesimis yang lain.

Barcelona 2.3 xG. Liverpool 1.6 xG.

Skor 3–0 itu menipu.

Dan di leg kedua, dengan xG yang hampir sama —
Liverpool menang 4–0.

Itulah kekuatan xG: dia baca permainan, bukan cuma skor.`,
      note: 'Posisikan xG sebagai peramal. Angle yang intriguing.',
    },
    {
      label: 'Opsi C — Data kontras langsung',
      labelColor: 'yellow',
      borderColor: 'border-accent-yellow',
      text: `Skor 3–0. Tapi xG cuma beda 0.7.

Leg 1 UCL 2019. Barcelona vs Liverpool.

Angka itu ceritain yang skor nggak bisa:
Liverpool main bagus — mereka cuma nggak beruntung.

Leg 2 di Anfield, Liverpool menang 4–0.
xG mereka 1.6 vs Barcelona 1.0.

xG nggak bohong.`,
      note: 'Tembak data kontras di awal. Paling to the point.',
    },
  ],
  // Slide 6
  [
    {
      label: 'Opsi A — Spoiler Kepa',
      labelColor: 'lime',
      borderColor: 'border-lime',
      text: `Ternyata xG nggak cuma buat striker.

Kiper juga punya versinya sendiri — namanya PSxG.

Negatif = kiper bagus, selamatkan lebih dari ekspektasi.
Positif = kiper kebobolan lebih banyak dari seharusnya.

Musim 2019/20, kiper dengan angka terburuk di EPL?

Kepa Arrizabalaga. Selisih +7.8.

Hampir 8 gol yang "harusnya" bisa dia selamatkan — tapi tidak.`,
      note: 'Nama Kepa sebagai spoiler bikin langsung penasaran.',
    },
    {
      label: 'Opsi B — Hook pertanyaan',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      text: `Gimana cara tahu kiper beneran bagus atau cuma beruntung?

Jawabannya: PSxG.

Post-Shot Expected Goals — xG versi kiper.

Ederson (Man City): −5.1 → selamatkan lebih dari ekspektasi.
Kepa (Chelsea): +7.8 → kebobolan jauh lebih banyak dari seharusnya.

Bedanya? Hampir 13 gol dalam satu musim.`,
      note: 'Pertanyaan universal soal kiper bagus vs beruntung.',
    },
    {
      label: 'Opsi C — Twist',
      labelColor: 'blue',
      borderColor: 'border-accent-blue',
      recommended: true,
      text: `Selama ini kita bahas xG dari sisi penyerang.

Tapi bagaimana dengan kiper?

Ada PSxG — dan ini bahkan lebih jujur dari clean sheet.

Alisson: −4.2. Elite.
Kepa: +7.8. Terburuk di EPL musim itu.

Selisih keduanya hampir 13 gol — dalam satu musim.`,
      note: 'Twist "bukan cuma buat striker" — elemen kejutan yang memorable.',
    },
  ],
  // Slide 7
  [
    {
      label: 'Opsi A — Filosofis',
      labelColor: 'lime',
      borderColor: 'border-lime',
      recommended: true,
      text: `xG nggak gantiin mata yang nonton bola.

Tapi tanpanya, kamu cuma nonton setengahnya.

Statistik bukan musuh dari rasa cinta ke sepakbola.
Justru dia yang bikin kamu makin jatuh cinta.

Coba cek xG tim favorit kamu di fbref.com — gratis.
Dijamin cara pandang kamu berubah setelah itu.

Save carousel ini buat referensi nonton bareng! 🔖

Pertanyaan buat kamu: striker EPL sekarang yang menurutmu paling overperform xG-nya siapa?`,
      note: 'Tone hangat, nggak terasa jualan. Koneksi jangka panjang.',
    },
    {
      label: 'Opsi B — Bold + debat',
      labelColor: 'orange',
      borderColor: 'border-accent-orange',
      text: `Analisis tanpa xG itu seperti nonton bola tanpa suara.

Kamu lihat gerakannya — tapi nggak denger ceritanya.

Sekarang kamu udah tau:
— xG ngukur kualitas peluang
— Kane elite dari keterbatasan
— Liverpool comeback bukan keajaiban
— Kepa bukan cuma sial

Drop nama striker favoritmu di komentar — gue cek xG-nya! 👇`,
      note: 'Recap + ajakan debat. Paling ampuh untuk engagement.',
    },
    {
      label: 'Opsi C — Minimalis',
      labelColor: 'yellow',
      borderColor: 'border-accent-yellow',
      text: `xG bukan segalanya.

Tapi tanpanya, analisis kamu kurang tajam.

Cek fbref.com — gratis.
Save kalau ini bermanfaat.
Tag teman yang masih debat soal jumlah tembakan. ⚽`,
      note: 'Super pendek dan percaya diri. Cocok kalau visual slide sangat kuat.',
    },
  ],
]
