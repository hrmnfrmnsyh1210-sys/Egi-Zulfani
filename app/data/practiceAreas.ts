export interface PracticeArea {
  id: string
  title: string
  shortDescription: string
  scope: string[]
  icon: 'shield' | 'scale' | 'home' | 'map' | 'briefcase' | 'document' | 'handshake'
}

/**
 * Seluruh deskripsi layanan merupakan draf dan ditandai [menunggu konfirmasi klien].
 */
export const practiceAreas: PracticeArea[] = [
  {
    id: 'hukum-pidana',
    title: 'Hukum Pidana',
    shortDescription:
      'Pendampingan hukum bagi pelapor, saksi, maupun terlapor pada tahap penyelidikan, penyidikan, hingga persidangan. [menunggu konfirmasi klien]',
    scope: [
      'Konsultasi dan laporan polisi',
      'Pendampingan pemeriksaan',
      'Pembelaan di pengadilan',
    ],
    icon: 'shield',
  },
  {
    id: 'hukum-perdata',
    title: 'Perdata',
    shortDescription:
      'Penanganan sengketa wanprestasi, perbuatan melawan hukum, utang piutang, dan gugatan perdata lainnya. [menunggu konfirmasi klien]',
    scope: [
      'Somasi dan negosiasi',
      'Gugatan & jawaban perdata',
      'Upaya hukum dan eksekusi',
    ],
    icon: 'scale',
  },
  {
    id: 'keluarga-dan-waris',
    title: 'Keluarga dan Waris',
    shortDescription:
      'Konsultasi serta pendampingan perkara perceraian, hak asuh anak, harta bersama, penetapan ahli waris, dan pembagian waris. [menunggu konfirmasi klien]',
    scope: [
      'Perceraian dan hak asuh',
      'Harta bersama',
      'Penetapan & sengketa waris',
    ],
    icon: 'home',
  },
  {
    id: 'pertanahan',
    title: 'Pertanahan',
    shortDescription:
      'Pemeriksaan dokumen kepemilikan, penyelesaian sengketa batas tanah, tumpang tindih sertifikat, dan transaksi properti. [menunggu konfirmasi klien]',
    scope: [
      'Telaah legalitas tanah',
      'Sengketa kepemilikan & batas',
      'Perjanjian jual beli / sewa',
    ],
    icon: 'map',
  },
  {
    id: 'ketenagakerjaan',
    title: 'Ketenagakerjaan',
    shortDescription:
      'Pendampingan hubungan industrial bagi pekerja maupun pengusaha terkait kontrak kerja, PHK, dan perselisihan hak. [menunggu konfirmasi klien]',
    scope: [
      'Perjanjian kerja & peraturan perusahaan',
      'Penyelesaian perselisihan PHK',
      'Bipartit, tripartit, dan PHI',
    ],
    icon: 'briefcase',
  },
  {
    id: 'bisnis-dan-kontrak',
    title: 'Bisnis dan Kontrak',
    shortDescription:
      'Penyusunan dan peninjauan perjanjian bisnis, kerja sama usaha, serta mitigasi risiko hukum bagi pelaku usaha. [menunggu konfirmasi klien]',
    scope: [
      'Penyusunan & review kontrak',
      'Pendampingan negosiasi bisnis',
      'Konsultasi kepatuhan usaha',
    ],
    icon: 'document',
  },
  {
    id: 'mediasi',
    title: 'Mediasi',
    shortDescription:
      'Fasilitasi penyelesaian sengketa di luar pengadilan untuk mencapai kesepakatan bersama secara lebih damai dan efisien. [menunggu konfirmasi klien]',
    scope: [
      'Mediasi sengketa keluarga & waris',
      'Mediasi perdata & bisnis',
      'Penyusunan akta perdamaian',
    ],
    icon: 'handshake',
  },
]
