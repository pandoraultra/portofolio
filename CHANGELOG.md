# Changelog: kedalaman, tipografi, dan identitas bagian
## Desain
- Font kembali ke Bricolage Grotesque (judul) dan Instrument Sans (teks), dipasang lokal.
- Tiap bagian punya permukaan, garis highlight, bayangan lembut, dan penanda nomor.
- Transisi Bots: naik, mengikuti garis, dari sisi, lalu penutup yang tenang.
- Hover kartu dan pegas tombol; bingkai gambar.
- Bots: identitas Pandora, evolusi bot, arsip aktivitas digital, dokumentasi komunitas.

## File
Baru: src/components/Chapter.jsx, public/dokumentasi/
Diubah: BotSpace.jsx, botData.js, Pages.jsx, index.css, main.jsx, components/Hero.jsx, components/Work.jsx, components/Hidden.jsx, components/*.jsx (bobot font), package.json, package-lock.json

## Mengganti dokumentasi
1. Salin gambar ke public/dokumentasi/, misalnya pandora.jpg.
2. Di src/botData.js isi `src: '/dokumentasi/pandora.jpg'` pada pandora, evolution, activities, atau archive, lalu ubah caption.
Nama file peka huruf besar-kecil. Sensor nomor telepon dan data pelanggan di tangkapan layar sebelum dipublikasikan.

## Termux
    pkg install nodejs-lts unzip
    unzip portfolio.zip -d ~ && cd ~/portfolio
    npm install
    npm run build
    npm run dev
Ekstrak di folder home Termux, bukan /sdcard.

## Pengujian (Chromium otomatis di Linux)
- Overflow: 8 lebar (360 sampai 1920px) pada /, /bots, /work; judul di /bots ponsel tidak terpotong setelah reveal.
- Home ↔ Work (wheel, sentuh simulasi), Work → Bots, Back, Forward, reload, menu samping, reduced motion, tanpa error konsol.
- Hover kartu bot; font termuat; label bab tidak tertutup header.
- Belum diuji: Termux, ponsel asli, Safari, Vercel, hover tiap elemen satu per satu, performa (FPS).

---
# Changelog: halaman Bot Community
## Perubahan
- Rute baru /bots: pembuka, perjalanan, proyek bot, komunitas, penutup.
- Area "Ada satu ruang lagi" di Work (sebelum Contact) dan menu Bots di header.
- Transisi ekspansi dari tombol atau tautan pemicu (clip-path dan spring). Home ↔ Work tetap memakai gestur dan panel lama.
- Hamburger di kiri pada semua ukuran, membuka panel samping ringkas. Menu desktop tetap ada.

## File baru
src/BotSpace.jsx, src/botData.js, src/Expand.jsx, src/components/Header.jsx, src/components/Hidden.jsx, public/bot.svg, public/group.svg

## File diubah
src/App.jsx, src/Pages.jsx, src/data.js (menu), src/index.css (panel), src/components/Chrome.jsx (Header dipindah), CHANGELOG.md

## Mengganti placeholder (src/botData.js)
- timeline: [judul, tahun, cerita]; tambah baris untuk bab baru.
- bots: name, tag, logo, desc, features, url. Ganti `[1, 2].map(...)` dengan daftar objek Anda.
- communities: name, image, desc, activity, url.
- Gambar disimpan di public/. url kosong membuat tombol nonaktif.
- Sapaan bot dan catatan penutup ada di src/BotSpace.jsx.

## Menambah halaman
Buat rute di App.jsx dan entri `nav` di data.js. Transisi khusus didaftarkan di `OVERLAYS`; tandai entri nav dengan `true` dan pakai ExpandLink bila perlu titik awal.

## Pengujian (Chromium otomatis)
- Tanpa overflow di 360 sampai 1920px (8 lebar) pada /, /work, /bots; tanpa error konsol.
- Ekspansi berawal dari posisi tombol (390 dan 1440px), overlay hilang setelahnya, juga dengan reduced motion.
- Back memulihkan posisi scroll Work tanpa overlay tersisa; Forward, reload /bots, kembali ke Work.
- Panel menu: fokus masuk, Escape menutup, buka dengan Enter, tertutup setelah memilih.
- Home ↔ Work: wheel, sentuh simulasi, pembatalan, momentum, menu header, Back, Forward, reload.
- Belum diuji: Android, iOS/Safari, trackpad asli, Vercel, pembaca layar, performa (FPS).

---
# Changelog
## Transisi (src/useBoundary.js)
Akar masalah: (1) seluruh halaman ikut di-scale dan diberi opacity tiap frame; (2) tiap notch wheel langsung melompatkan progres, lalu dibatalkan tween terpisah; (3) satu aliran scroll tanpa jeda 220 ms tidak pernah dianggap gestur baru.
Perbaikan: input hanya mengubah target, satu loop rAF mengejarnya dan menurunkannya saat diam; gestur sentuh melanjutkan progres terakhir; dorongan baru dikenali lewat jeda, lonjakan delta, atau bertahan di batas; yang bergerak hanya panel dan lapisan gelap.
## Desktop dan tipografi
- Font Manrope (dipasang lokal), spasi huruf dilonggarkan, ukuran judul dibatasi.
- Hero 12 kolom, tinggi maksimum 56rem, ditutup baris disiplin; jarak About dikurangi.
- Portfolio: ritme 1 penuh, 7+5, 5+7; tinggi gambar sebaris sama; gambar placeholder satu keluarga.
- Expertise menjadi dua kolom dengan judul sticky.
## Animasi baru
Reveal nama per kata, cahaya mengikuti pointer, cincin orbit, marquee, tilt dan kilau pada proyek. Semua menghormati reduced motion.
## Responsif
Grid menjadi satu kolom di bawah 768px dengan rasio gambar 4:3; Expertise dua kolom mulai 1024px.

## Pengujian yang dijalankan (Chromium otomatis)
- Overflow horizontal di 360, 390, 430, 768, 1024, 1280, 1440, 1920px pada kedua rute: tidak ada.
- Gestur dibatalkan 5 kali (wheel 1440px, sentuh simulasi 390px): panel kembali ke posisi awal; lompatan terbesar antarframe 14px (wheel) dan 9px (sentuh).
- Transisi penuh dua arah; momentum wheel tiruan tidak memicu perpindahan.
- Menu header, Back, Forward, reload kedua rute, juga dengan reduced motion; gestur dengan reduced motion.
- Tanpa error konsol.

Belum diuji: perangkat Android dan trackpad asli, Safari, Vercel, performa (FPS).
