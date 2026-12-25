# Egi Zulfani, S.H., CPM. & Rekan

Website company profile untuk **Kantor Advokat dan Konsultan Hukum Egi Zulfani, S.H., CPM. & Rekan** (Pontianak & Bekasi).

## Stack
- **Nuxt 4** (static site / prerender)
- **Tailwind CSS**
- **TypeScript**

## Perintah
```bash
npm install
npm run dev       # Server pengembangan lokal
npm run generate  # Build statis ke .output/public
npm run preview   # Pratinjau hasil build
```

## Struktur Konten
Seluruh konten teks dikelola di folder `app/data/`:
- `site.ts` — identitas kantor, alamat Pontianak & Bekasi, kontak, profil, visi-misi, nilai, alur konsultasi.
- `practiceAreas.ts` — bidang praktik hukum.
- `team.ts` — daftar tim advokat & konsultan.
- `gallery.ts` — daftar foto galeri dokumentasi klien (`public/images/gallery/`).
