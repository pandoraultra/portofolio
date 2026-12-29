// GANTI semua teks dalam [kurung siku] dengan data asli Anda.
export const profile = {
  name: '[Nama Lengkap]', short: '[Nama]', title: 'Creative developer & designer',
  location: '[Kota], Indonesia', status: 'Terbuka untuk proyek baru', id: 'ID 0000-0000',
  email: 'email@contoh.com', portrait: '/portrait.svg',
  intro: 'Saya merancang dan membangun antarmuka web yang jelas, cepat, dan punya karakter.',
  statement: 'Desain yang baik terasa tenang, lalu diingat.',
}
export const socials = [ ['Github','https://github.com/'], ['Linkedin','https://linkedin.com/'], ['Instagram','https://instagram.com/'] ]
export const nav = ['Home','About','Expertise','Projects','Experience','Contact']
export const about = {
  lead: 'Saya bekerja di pertemuan antara desain dan kode.',
  story: '[Ceritakan singkat latar belakang Anda: dari mana mulai, apa yang dipelajari, dan apa yang sekarang dikerjakan.]',
  philosophy: 'Kurangi sampai tersisa yang penting, lalu kerjakan yang tersisa dengan sungguh-sungguh.',
  principles: [['Pahami dulu','Masalah dan pengguna sebelum tampilan.'],['Uji di perangkat nyata','Layar kecil dan jaringan lambat ikut dihitung.'],['Rapikan sampai akhir','Aksesibilitas, performa, dan detail bukan tambahan.']],
}
export const skills = [
  ['Frontend development','Antarmuka responsif yang mudah dirawat.',['React','Vite','Tailwind','TypeScript']],
  ['Backend development','API dan data yang menopang produk.',['Node.js','Express','PostgreSQL','REST']],
  ['UI/UX design','Alur, wireframe, dan prototipe.',['Figma','Riset','Design system']],
  ['Graphic design','Identitas dan komposisi visual.',['Tipografi','Layout','Branding']],
  ['Motion design','Gerak yang menjelaskan perubahan.',['GSAP','Framer Motion','After Effects']],
  ['Creative development','Eksperimen interaktif di browser.',['Canvas','WebGL','SVG']],
]
export const projects = [
  { name:'[Proyek satu]', cat:'Aplikasi web', year:'[Tahun]', desc:'[Masalah yang diselesaikan dan peran Anda.]', tech:['React','Node.js'], img:'/projects/one.svg', live:'https://example.com', code:'https://github.com/' },
  { name:'[Proyek dua]', cat:'Identitas merek', year:'[Tahun]', desc:'[Konsep, proses, dan hasil desain.]', tech:['Figma','Illustrator'], img:'/projects/two.svg', live:'https://example.com', code:'https://github.com/' },
  { name:'[Proyek tiga]', cat:'Situs interaktif', year:'[Tahun]', desc:'[Pengalaman yang dibangun dan tantangannya.]', tech:['GSAP','Vite'], img:'/projects/three.svg', live:'https://example.com', code:'https://github.com/' },
]
export const journey = [1,2,3].map(n => ({ year:'[Tahun]', role:`[Posisi atau aktivitas ${n}]`, org:'[Organisasi atau proyek]', desc:'[Tanggung jawab dan hal yang dipelajari.]' }))
