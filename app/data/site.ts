export interface OfficeInfo {
  id: 'pontianak' | 'bekasi'
  city: string
  label: string
  address: string
  mapsQuery: string
  mapsEmbedUrl: string
  mapsUrl: string
  hours: string
}

export interface ProcessStep {
  step: string
  title: string
  description: string
}

export interface ValueItem {
  title: string
  description: string
}

export interface NavItem {
  label: string
  to: string
}

export const siteData = {
  name: 'Egi Zulfani, S.H., CPM. & Rekan',
  shortName: 'Egi Zulfani & Rekan',
  type: 'Kantor Advokat dan Konsultan Hukum',
  typeEn: 'Advocate and Legal Consultant',
  tagline:
    'Pendampingan dan konsultasi hukum yang terarah, menjaga kerahasiaan klien, dan mengedepankan penyelesaian yang proporsional.',
  heroNotice: '[menunggu konfirmasi klien]',
  email: 'zulfani361@gmail.com',
  instagram: {
    handle: 'E.Zifan',
    url: 'https://instagram.com/E.Zifan',
  },
  phones: [
    { display: '0897-1766-743', raw: '08971766743', isPrimary: true },
    { display: '0878-8619-9868', raw: '087886199868', isPrimary: false },
    { display: '0818-2704-82', raw: '0818270482', isPrimary: false },
  ],
  whatsapp: {
    display: '0897-1766-743',
    number: '628971766743',
    defaultMessage:
      'Halo Egi Zulfani, S.H., CPM. & Rekan, saya ingin berkonsultasi mengenai permasalahan hukum.',
  },
  logo: {
    src: '/images/logo.png',
    alt: 'Logo Egi Zulfani, S.H., CPM. & Rekan',
  },
  siteUrl: 'https://egizulfanirekan.vercel.app',
  navItems: [
    { label: 'Beranda', to: '/#beranda' },
    { label: 'Tentang', to: '/#tentang' },
    { label: 'Layanan', to: '/#layanan' },
    { label: 'Tim', to: '/#tim' },
    { label: 'Alur', to: '/#alur' },
    { label: 'Galeri', to: '/#galeri' },
    { label: 'Kontak', to: '/#kontak' },
  ] as NavItem[],
  offices: [
    {
      id: 'pontianak',
      city: 'Pontianak',
      label: 'Kantor Pontianak',
      address:
        'Jl. Purnajaya 1 No. 28, Kel. Siantan Hilir, Kec. Pontianak Utara, Kalimantan Barat 78243',
      mapsQuery:
        'Jl. Purnajaya 1 No. 28, Siantan Hilir, Pontianak Utara, Kalimantan Barat 78243',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Jl.+Purnajaya+1+No.+28,+Siantan+Hilir,+Pontianak+Utara,+Kalimantan+Barat+78243&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Jl.+Purnajaya+1+No.+28,+Siantan+Hilir,+Pontianak+Utara,+Kalimantan+Barat+78243',
      hours: 'Senin – Jumat, berdasarkan perjanjian [menunggu konfirmasi klien]',
    },
    {
      id: 'bekasi',
      city: 'Bekasi',
      label: 'Kantor Bekasi',
      address:
        'Jl. Raya Mustikasari No. 151, RT 01 RW 02, Kel. Mustikasari, Kec. Mustika Jaya, Kota Bekasi, Jawa Barat 17157',
      mapsQuery:
        'Jl. Raya Mustikasari No. 151, Mustikasari, Mustika Jaya, Kota Bekasi, Jawa Barat 17157',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Jl.+Raya+Mustikasari+No.+151,+Mustikasari,+Mustika+Jaya,+Kota+Bekasi,+Jawa+Barat+17157&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Mustikasari+No.+151,+Mustikasari,+Mustika+Jaya,+Kota+Bekasi,+Jawa+Barat+17157',
      hours: 'Senin – Jumat, berdasarkan perjanjian [menunggu konfirmasi klien]',
    },
  ] as OfficeInfo[],
  about: {
    eyebrow: 'Tentang Kami',
    title: 'Profil Kantor',
    profile: [
      'Egi Zulfani, S.H., CPM. & Rekan adalah kantor advokat dan konsultan hukum yang berlokasi di Pontianak dan Bekasi. Kami melayani masyarakat, pelaku usaha, dan lembaga dalam menghadapi persoalan hukum melalui pendekatan yang terstruktur, komunikatif, dan sesuai dengan ketentuan peraturan perundang-undangan. [menunggu konfirmasi klien]',
      'Setiap perkara ditangani dengan mendengarkan duduk persoalan secara cermat, menelaah dokumen dan fakta yang relevan, serta menyampaikan opsi penyelesaian hukum—baik di dalam maupun di luar pengadilan—secara terbuka kepada klien. [menunggu konfirmasi klien]',
    ],
    vision:
      'Menjadi kantor advokat dan konsultan hukum yang kredibel, jujur, dan dapat diandalkan dalam memberikan akses konsultasi serta pendampingan hukum bagi masyarakat dan dunia usaha. [menunggu konfirmasi klien]',
    mission: [
      'Memberikan analisis hukum yang objektif, jelas, dan mudah dipahami klien. [menunggu konfirmasi klien]',
      'Mengedepankan etika profesi advokat, kerahasiaan informasi, serta komunikasi yang terbuka. [menunggu konfirmasi klien]',
      'Mengupayakan penyelesaian sengketa secara efektif, termasuk melalui jalur mediasi dan non-litigasi bila memungkinkan. [menunggu konfirmasi klien]',
    ],
    values: [
      {
        title: 'Integritas',
        description:
          'Menjalankan profesi sesuai kode etik, menyampaikan risiko dan opsi hukum apa adanya tanpa janji yang tidak realistis. [menunggu konfirmasi klien]',
      },
      {
        title: 'Kerahasiaan',
        description:
          'Menjaga seluruh dokumen, identitas, dan keterangan klien secara ketat sesuai kewajiban kerahasiaan profesi. [menunggu konfirmasi klien]',
      },
      {
        title: 'Profesionalisme',
        description:
          'Bekerja secara tertib, terukur, dan tepat waktu dalam setiap tahapan konsultasi maupun pendampingan hukum. [menunggu konfirmasi klien]',
      },
    ] as ValueItem[],
  },
  process: [
    {
      step: '01',
      title: 'Hubungi',
      description:
        'Sampaikan gambaran umum persoalan hukum Anda melalui WhatsApp, telepon, atau email kantor.',
    },
    {
      step: '02',
      title: 'Jadwalkan',
      description:
        'Tim kami mengatur waktu konsultasi tatap muka di kantor Pontianak/Bekasi atau secara daring.',
    },
    {
      step: '03',
      title: 'Analisis Kasus',
      description:
        'Advokat menelaah fakta, kronologi, serta dokumen pendukung untuk memetakan opsi langkah hukum.',
    },
    {
      step: '04',
      title: 'Pendampingan',
      description:
        'Pelaksanaan langkah hukum yang disepakati, mulai dari mediasi, somasi, hingga pendampingan perkara.',
    },
  ] as ProcessStep[],
  disclaimer:
    'Informasi pada situs ini bersifat umum dan bukan merupakan nasihat hukum resmi.',
}

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || siteData.whatsapp.defaultMessage
  return `https://wa.me/${siteData.whatsapp.number}?text=${encodeURIComponent(text)}`
}
