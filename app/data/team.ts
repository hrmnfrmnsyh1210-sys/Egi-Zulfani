export interface TeamMember {
  id: string
  name: string
  role: string
  photo: string
  photoAlt: string
  bio: string
  focus?: string[]
  isDraft: boolean
}

/**
 * Data profil tim merupakan draf — ganti foto dan bio setelah data resmi dikonfirmasi klien.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'egi-zulfani',
    name: 'Egi Zulfani, S.H., CPM.',
    role: 'Pendiri / Advokat & Konsultan Hukum',
    photo: '/images/team-placeholder.svg',
    photoAlt: 'Foto placeholder Egi Zulfani, S.H., CPM.',
    bio: 'Profil singkat, riwayat pendidikan, dan fokus praktik akan diperbarui sesuai data resmi dari klien. [menunggu konfirmasi klien]',
    focus: ['Litigasi & Non-Litigasi', 'Mediasi'],
    isDraft: true,
  },
  {
    id: 'rekan-1',
    name: 'Rekan Advokat [Nama Menyusul]',
    role: 'Advokat / Konsultan Hukum',
    photo: '/images/team-placeholder.svg',
    photoAlt: 'Foto placeholder Rekan Advokat',
    bio: 'Slot profil rekan advokat. Silakan lengkapi nama, gelar, foto, dan deskripsi singkat. [menunggu konfirmasi klien]',
    focus: ['Perdata & Bisnis'],
    isDraft: true,
  },
  {
    id: 'rekan-2',
    name: 'Rekan Advokat [Nama Menyusul]',
    role: 'Konsultan Hukum',
    photo: '/images/team-placeholder.svg',
    photoAlt: 'Foto placeholder Konsultan Hukum',
    bio: 'Slot profil rekan konsultan hukum. Silakan lengkapi nama, gelar, foto, dan deskripsi singkat. [menunggu konfirmasi klien]',
    focus: ['Pertanahan & Keluarga'],
    isDraft: true,
  },
]
