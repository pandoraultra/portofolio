import { pandoraMedia, evolutionMedia, archiveMedia } from './media'

export const timeline = [
  {
    title: 'First Encounter',
    year: 'Oct 2024',
    text: 'Semuanya berawal ketika melihat pesan sambutan otomatis di sebuah grup WhatsApp. Rasa penasaran membuatku ingin memiliki dan mengelola bot sendiri, bukan sekadar menyewa layanan orang lain.'
  },
  {
    title: 'The First Script',
    year: '2024',
    text: 'Aku mulai dari script sederhana yang kudapatkan dan menjalankannya melalui panel murah. Dari sana, aku belajar memahami cara kerja bot dan mulai mengenal berbagai kemungkinan yang bisa dikembangkan.'
  },
  {
    title: 'A New Foundation',
    year: '2024–2025',
    text: 'Perjalanan berlanjut dengan menggunakan script premium Alice. Pengalaman ini menjadi salah satu bagian dari proses memahami pengelolaan bot dengan sistem yang lebih kompleks.'
  },
  {
    title: 'Beyond the Original',
    year: 'Nov 2025',
    text: 'Aku membeli Jagoan Project dan mulai melakukan banyak penyesuaian. Memperbaiki error, mengubah fitur, mengelola kebutuhan API, hingga mengembangkan dan mengemas ulang sejumlah fitur menjadi plugin.'
  },
  {
    title: 'Pandora Ultra',
    year: 'Present',
    text: 'Dari berbagai proses tersebut, Pandora Ultra berkembang menjadi identitas bot yang sekarang. Bukan script yang kubangun dari nol, melainkan proyek yang terus kubentuk melalui modifikasi, pengembangan, dan pengelolaan.'
  },
]

export const pandora = {
  ...pandoraMedia,
  story: 'Berawal dari rasa ingin tahu, berkembang menjadi sesuatu yang punya identitas sendiri. Pandora Ultra adalah bagian dari perjalananku di dunia digital; sebuah proyek yang terus berkembang melalui eksperimen, penyesuaian, dan pengalaman.'
}

export const evolution = [
  {
    title: '01 — Simple Script',
    desc: 'Langkah pertama menjalankan bot WhatsApp menggunakan script sederhana melalui panel.'
  },
  {
    title: '02 — Alice',
    desc: 'Mulai menggunakan script premium dan mengenal pengelolaan bot dengan sistem yang lebih kompleks.'
  },
  {
    title: '03 — Jagoan Project',
    desc: 'Memodifikasi script, memperbaiki error, menyesuaikan fitur, dan mengembangkan plugin.'
  },
  {
    title: '04 — Pandora Ultra',
    desc: 'Membentuk identitas dan mengembangkan proyek menjadi bot yang terus dikelola hingga sekarang.'
  },
].map((item, i) => ({
  ...item,
  ...evolutionMedia[i],
}))

export const activities = [
  {
    title: 'Panel Services',
    note: 'Menjual panel sebagai salah satu layanan digital. Dari aktivitas ini, aku belajar tentang pengelolaan layanan, kebutuhan pengguna, dan tanggung jawab menjaga layanan tetap berjalan.'
  },
  {
    title: 'WhatsApp Bot Rental',
    note: 'Menyediakan layanan penyewaan bot WhatsApp untuk kebutuhan komunitas. Aktivitas ini juga menjadi pengalaman dalam mengelola layanan dan menghadapi kebutuhan pengguna.'
  },
  {
    title: 'Number Services',
    note: 'Menjual nomor untuk berbagai kebutuhan digital. Salah satu aktivitas sampingan yang ikut menjadi bagian dari perjalanan usahaku.'
  },
  {
    title: 'Other Digital Services',
    note: 'Mencoba berbagai layanan digital lainnya, mengikuti kebutuhan, kesempatan, dan hal-hal baru yang bisa dipelajari.'
  },
]

export const archive = archiveMedia
