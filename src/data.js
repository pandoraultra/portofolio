import { projectMedia } from './media'

export const profile = {
  name: 'Theo',
  short: 'Theo',
  title: 'Graphic Designer',
  location: 'Indonesia',
  status: '',
  id: '',
  email: '',
  portrait: '/portrait.svg',
  intro: 'I turn ideas into visual identities.',
  statement: 'Aku harus punya kendali penuh atas keinginanku.',
}

export const socials = []

export const nav = [
  ['Home', '/', 'home'],
  ['About', '/#about', 'about'],
  ['Portfolio', '/work', 'portfolio'],
  ['Contact', '/work#contact', 'contact'],
  ['Bots', '/bots', 'bots', true],
]

export const about = {
  lead: 'Kreativitas selalu menemukan bentuknya sendiri.',
  story:
    'Perjalananku di dunia kreatif dimulai dari editing video pada 2019. Dari KineMaster dan CapCut, aku kemudian mengenal Alight Motion, hingga akhirnya mulai mengeksplorasi dunia desain pada 2024. GFX menjadi titik awal sebelum aku mencoba berbagai pendekatan visual seperti Typography, C4D, Manipulation, dan L2D. Di luar desain, ketertarikanku pada dunia digital membawaku mengenal pengembangan dan pengelolaan bot WhatsApp. Semuanya tumbuh dari rasa ingin tahu dan keinginan untuk memiliki kendali atas sesuatu yang kubangun.',
  philosophy:
    'Tidak semua hal harus mengikuti bentuk yang sudah ada. Terkadang, kita perlu menciptakan bentuk kita sendiri.',
  principles: [
    [
      'Explore without limits',
      'Terus mencoba pendekatan baru tanpa kehilangan karakter sendiri.',
    ],
    [
      'Build with intention',
      'Setiap karya seharusnya memiliki alasan di balik bentuknya.',
    ],
    [
      'Stay in control',
      'Memahami apa yang dikerjakan, bukan sekadar mengikuti hasil.',
    ],
  ],
}

export const skills = [
  [
    'GFX',
    'Eksplorasi komposisi visual, pencahayaan, tekstur, dan atmosfer untuk membangun karya grafis.',
    ['Graphic Composition', 'Visual Effects', 'Digital Artwork'],
  ],
  [
    'Typography',
    'Mengolah huruf sebagai elemen visual untuk membangun karakter, hierarki, dan suasana.',
    ['Type Composition', 'Editorial Layout', 'Letterform'],
  ],
  [
    'C4D',
    'Eksplorasi visual tiga dimensi melalui bentuk, perspektif, pencahayaan, dan komposisi.',
    ['3D Visual', 'Lighting', 'Composition'],
  ],
  [
    'Manipulation',
    'Menggabungkan elemen visual menjadi komposisi baru dengan pendekatan kreatif.',
    ['Photo Composition', 'Visual Retouching', 'Creative Editing'],
  ],
  [
    'L2D',
    'Eksplorasi visual berbasis ilustrasi dan elemen dua dimensi.',
    ['2D Visual', 'Character Artwork', 'Visual Composition'],
  ],
  [
    'Video Editing',
    'Berawal dari editing video dan berkembang menjadi ketertarikan pada gerak serta penyampaian visual.',
    ['KineMaster', 'CapCut', 'Alight Motion'],
  ],
]

export const disciplines = skills.map(s => s[0])

// Galeri akan diisi dengan karya asli.
export const projects = projectMedia

export const process = [
  [
    'Explore',
    'Mencari referensi, mengamati berbagai pendekatan, dan membuka kemungkinan visual.',
    'inspirasi dan arah kreatif',
  ],
  [
    'Concept',
    'Menentukan gagasan utama dan karakter yang ingin disampaikan.',
    'konsep visual',
  ],
  [
    'Compose',
    'Menyusun elemen, warna, tipografi, dan detail menjadi satu kesatuan.',
    'komposisi visual',
  ],
  [
    'Refine',
    'Mengevaluasi hasil, memperbaiki detail, dan menjaga konsistensi.',
    'hasil yang lebih matang',
  ],
  [
    'Deliver',
    'Mempersiapkan karya dalam bentuk akhir sesuai kebutuhan.',
    'final artwork',
  ],
]

export const journey = [
  {
    year: '2019',
    role: 'First Steps in Editing',
    org: 'KineMaster & CapCut',
    desc: 'Mulai mengenal editing video dan membagikan hasil eksplorasi melalui konten Free Fire.',
  },
  {
    year: '2020',
    role: 'Exploring Motion',
    org: 'Alight Motion',
    desc: 'Mulai mengeksplorasi editing yang lebih dinamis dan mengenal berbagai kemungkinan visual.',
  },
  {
    year: '2021',
    role: 'A Chapter Ends',
    org: 'YouTube',
    desc: 'Mengakhiri aktivitas sebagai kreator konten setelah merasa lelah dengan rutinitas membuat konten.',
  },
  {
    year: '2024',
    role: 'Entering Graphic Design',
    org: 'GFX & Visual Exploration',
    desc: 'Mulai serius mempelajari desain grafis, kemudian mencoba Typography, C4D, Manipulation, dan L2D.',
  },
  {
    year: 'Oct 2024',
    role: 'Entering the Digital Space',
    org: 'WhatsApp Bot',
    desc: 'Mulai mengenal bot WhatsApp dan mencoba menjalankan bot sendiri melalui script sederhana.',
  },
  {
    year: 'Nov 2025',
    role: 'Developing Pandora Ultra',
    org: 'Bot Development & Management',
    desc: 'Mengembangkan dan memodifikasi script Jagoan Project, memperbaiki fitur, serta membentuk identitas Pandora Ultra.',
  },
]
