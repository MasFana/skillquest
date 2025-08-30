# SKILLQUEST - Panduan Karier Bergamifikasi

SKILLQUEST adalah platform pembelajaran berbasis gamifikasi yang mengubah perjalanan karier teknologi menjadi pengalaman seperti RPG. Temukan jalur karier ideal Anda melalui quest yang menarik, tingkatkan keterampilan, dan buka potensi Anda sepenuhnya.

## ✨ Fitur Utama

- **🎯 Quest Penemuan Karir**: Kuis interaktif untuk menemukan peran teknologi yang paling cocok
- **🗺️ Roadmap Pembelajaran**: Jalur pembelajaran terstruktur berdasarkan peran yang dipilih
- **🏆 Sistem Gamifikasi**: Dapatkan XP, level up, dan kumpulkan badge
- **🔥 Streak Tracking**: Pantau konsistensi belajar harian Anda
- **🏅 Leaderboard**: Bersaing dengan pengguna lain di papan peringkat
- **📊 Progress Tracking**: Pantau kemajuan quest dan objectives

## 🚀 Rute Aplikasi

### Halaman Utama
| Rute | Deskripsi |
|------|-----------|
| `/` | Halaman utama dan landing page |
| `/dashboard` | Dashboard utama dengan statistik progress |
| `/login` | Halaman login pengguna |
| `/register` | Halaman pendaftaran pengguna baru |

### Quest & Pembelajaran
| Rute | Deskripsi |
|------|-----------|
| `/questionnaire` | Kuis penemuan minat dan bakat karir |
| `/role-reveal` | Reveal hasil rekomendasi peran karir |
| `/quests` | Daftar semua quest yang tersedia |
| `/quests/:id` | Detail quest spesifik |
| `/quests/workspace` | Area kerja untuk menyelesaikan quest |
| `/quests/complete` | Konfirmasi penyelesaian quest |
| `/roadmap` | Roadmap pembelajaran berdasarkan peran |

### Fitur Pengguna
| Rute | Deskripsi |
|------|-----------|
| `/profile` | Profil pengguna dan pencapaian |
| `/leaderboard` | Papan peringkat pengguna |

### Admin (Protected)
| Rute | Deskripsi |
|------|-----------|
| `/admin` | Dashboard admin |
| `/admin/quests` | Manajemen quest |
| `/admin/users` | Manajemen pengguna |

## 🔌 API Endpoints

### Questionnaire
| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/questionnaire` | GET | Mendapatkan daftar pertanyaan kuis |
| `/api/questionnaire/submit` | POST | Submit jawaban kuis dan dapatkan rekomendasi peran |

### Quests
| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/quests/complete` | POST | Menandai quest sebagai selesai |
| `/api/quests/progress` | POST, GET | Update dan get progress quest |

## 🛠️ Teknologi

- **Framework**: Next.js dengan App Router
- **UI Library**: React dengan TypeScript
- **Styling**: Tailwind CSS dengan custom RPG theme
- **UI Components**: shadcn/ui dengan komponen yang dapat disesuaikan
- **Database**: Prisma (dalam pengembangan)
- **Authentication**: NextAuth.js (dalam pengembangan)
- **Deployment**: Vercel

## 🎨 Tema Gamifikasi

SKILLQUEST menggunakan tema RPG dark dengan:
- Palette warna ungu dan biru tua yang misterius
- Animasi glow dan floating untuk elemen interaktif
- Progress bars dan badge systems
- Ikon dan visual yang terinspirasi game RPG

## 🚀 Memulai

### Prerequisites
- Node.js 18+ 
- pnpm (direkomendasikan) atau npm

### Installation
1. Clone repository
```bash
git clone https://github.com/MasFana/skillquest
cd skillquest
```

2. Install dependencies
```bash
pnpm install
```

3. Setup database (dalam pengembangan)
```bash
pnpm prisma generate
pnpm prisma db push
```

4. Jalankan development server
```bash
pnpm dev
```

5. Buka [http://localhost:3000](http://localhost:3000) di browser

## 📦 Struktur Project

```
skillquest/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin pages
│   ├── dashboard/         # User dashboard
│   ├── questionnaire/     # Career quiz
│   ├── quests/           # Quest pages
│   └── ...
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── gamification/     # Gamification components
│   ├── questionnaire/    # Quiz components
│   └── ...
├── lib/                  # Utility libraries
├── hooks/                # Custom React hooks
└── public/               # Static assets
```

## 🎯 Status Pengembangan

SKILLQUEST saat ini dalam tahap pengembangan aktif dengan fitur-fitur:
- [x] Design system dan tema gamifikasi
- [x] Halaman auth (login/register)
- [x] Sistem kuis penemuan karir
- [x] Komponen UI lengkap
- [ ] Integrasi database
- [ ] Sistem autentikasi
- [ ] Fitur quest lengkap
- [ ] Sistem XP dan leveling
- [ ] Badge achievements

## 🤝 Berkontribusi

Kontribusi sangat diterima! Silakan buka issue atau pull request untuk:
- Melaporkan bug
- Menyarankan fitur baru
- Meningkatkan dokumentasi

## 📄 Lisensi

Projek ini dilisensikan di bawah MIT License - lihat file LICENSE untuk detailnya.

---

**Selamat berpetualang di SKILLQUEST!** 🎮✨