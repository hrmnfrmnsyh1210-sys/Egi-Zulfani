export interface GalleryItem {
  id: string
  category: string
  image: string
  alt: string
}

/**
 * 9 foto terpilih & teroptimasi WebP di public/images/gallery/ (tanpa duplikat).
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'galeri-01',
    category: 'Pengadilan',
    image: '/images/gallery/gallery-01.webp',
    alt: 'Dokumentasi pendampingan klien di ruang informasi pengadilan',
  },
  {
    id: 'galeri-02',
    category: 'Pengadilan',
    image: '/images/gallery/gallery-02.webp',
    alt: 'Dokumentasi pendampingan klien di Pengadilan Negeri Tangerang',
  },
  {
    id: 'galeri-03',
    category: 'Kepolisian',
    image: '/images/gallery/gallery-03.webp',
    alt: 'Dokumentasi pendampingan hukum di lobi Polsek',
  },
  {
    id: 'galeri-04',
    category: 'Konsultasi',
    image: '/images/gallery/gallery-04.webp',
    alt: 'Dokumentasi serah terima dokumen hukum',
  },
  {
    id: 'galeri-05',
    category: 'Kepolisian',
    image: '/images/gallery/gallery-05.webp',
    alt: 'Dokumentasi pendampingan klien di Ditreskrimsus',
  },
  {
    id: 'galeri-06',
    category: 'Lapangan',
    image: '/images/gallery/gallery-06.webp',
    alt: 'Dokumentasi peninjauan lapangan bersama klien',
  },
  {
    id: 'galeri-07',
    category: 'Kepolisian',
    image: '/images/gallery/gallery-07.webp',
    alt: 'Dokumentasi pendampingan klien di Polsek Palmerah',
  },
  {
    id: 'galeri-08',
    category: 'Pengadilan',
    image: '/images/gallery/gallery-08.webp',
    alt: 'Dokumentasi tim dan klien di depan gedung pengadilan',
  },
  {
    id: 'galeri-09',
    category: 'Pengadilan',
    image: '/images/gallery/gallery-09.webp',
    alt: 'Dokumentasi pendampingan hukum bersama tim di pengadilan',
  },
]
