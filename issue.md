# 📋 Project Issue — Web Kelas XI Kartini 8

> **Status:** Planning  
> **Type:** Feature / Project Setup  
> **Priority:** High  
> **Assignee:** Junior Developer / AI Model  

---

## 🎯 Overview

Membangun aplikasi web modern bertema **bersih dan elegan** untuk kelas XI Kartini 8. Aplikasi ini berbasis **Next.js App Router**, menggunakan **Supabase** sebagai backend, animasi kelas tinggi via **GSAP**, dan komponen interaktif dari **React Bits**. Pengalaman pertama pengguna dimulai dengan **intro/loading screen animasi** sebelum masuk ke halaman utama website.

---

## 🎨 Design System

### Warna
| Token | Nilai |
|---|---|
| Background | `#ffffff` (Putih) |
| Font Utama | `#0f172b` (Hampir Hitam) |
| Accent (opsional) | `#111111` / abu gelap |

### Tipografi
| Kegunaan | Font |
|---|---|
| Judul / Heading | **Montserrat** (Google Fonts) |
| Body / Paragraf | **Lato** atau **Open Sans** (Google Fonts) |

### Prinsip Desain
- Minimalis dan bersih (white space yang cukup)
- Kontras tinggi hitam-putih
- Animasi yang halus, tidak berlebihan
- Mobile-first & fully responsive

---

## 🏗️ Tech Stack

### Core Framework
| Package | Kegunaan |
|---|---|
| `next` (v14+, App Router) | Framework utama SSR/SSG/API |
| `react` & `react-dom` | UI rendering |
| `typescript` | Type safety |

### Styling
| Package | Kegunaan |
|---|---|
| `tailwindcss` (v4+) | Utility-first CSS |
| `@tailwindcss/typography` | Styling konten prose |
| `clsx` + `tailwind-merge` | Conditional & safe classname utility |
| `class-variance-authority` | Komponen variant management |

### Animasi
| Package | Kegunaan |
|---|---|
| `gsap` + `@gsap/react` | Animasi performa tinggi (intro screen, scroll trigger, transisi) |

### Komponen Interaktif
| Package | Kegunaan |
|---|---|
| `react-bits` | Komponen UI interaktif siap pakai |
| Splash Cursor (React Bits) | Cursor effect interaktif dengan rainbow mode |

> 🔗 Referensi Splash Cursor: https://www.reactbits.dev/tools/background-studio?bg=splash-cursor&RAINBOW_MODE=true

### Backend & Database
| Package | Kegunaan |
|---|---|
| `@supabase/supabase-js` | Supabase client (Auth, Database, Storage) |
| `@supabase/ssr` | Integrasi Supabase untuk Next.js SSR |

### Forms & Validasi
| Package | Kegunaan |
|---|---|
| `react-hook-form` | Form state management |
| `zod` | Schema & input validation |
| `@hookform/resolvers` | Bridge Zod + React Hook Form |

### Utilitas Umum
| Package | Kegunaan |
|---|---|
| `lucide-react` | Icon SVG library |
| `date-fns` | Format & manipulasi tanggal |

### Dev Dependencies
| Package | Kegunaan |
|---|---|
| `eslint` + `eslint-config-next` | Linting |
| `prettier` + `prettier-plugin-tailwindcss` | Code formatting & auto-sort Tailwind class |

---

## 📁 Project Structure

```
PROJECT WEB KELAS V2/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (main)/
│   │   ├── dashboard/page.tsx
│   │   └── layout.tsx            # Layout dengan auth guard
│   ├── api/                      # Route Handlers (Next.js)
│   ├── globals.css               # Import Google Fonts, Tailwind base
│   ├── layout.tsx                # Root layout (font setup, SplashCursor global)
│   └── page.tsx                  # Landing Page
├── components/
│   ├── ui/                       # Base components (Button, Input, Card, Badge, dll)
│   ├── sections/                 # Bagian halaman (Hero, Features, Footer)
│   ├── shared/                   # Komponen bersama (Navbar, Sidebar)
│   └── intro/
│       └── IntroScreen.tsx       # ⭐ Komponen animasi intro/loading screen
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Supabase browser client
│   │   └── server.ts             # Supabase server client (SSR)
│   └── utils.ts                  # Helper (cn, formatDate)
├── hooks/
│   ├── use-auth.ts               # Hook autentikasi Supabase
│   └── use-intro.ts              # Hook untuk trigger & control intro screen
├── types/index.ts
├── middleware.ts                 # Proteksi route (redirect ke login jika belum auth)
├── .env.local                    # ENV variables (tidak di-commit)
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Feature Issues

---

### Issue #1 — Project Initialization & Configuration

**Goal:** Setup proyek dari nol, semua dependencies terpasang, font & design system terkonfigurasi.

**Tasks:**
- [ ] Init proyek dengan `create-next-app` (TypeScript + App Router + Tailwind)
- [ ] Install seluruh dependencies (lihat Tech Stack di atas)
- [ ] Konfigurasi `tailwind.config.ts`:
  - Custom color tokens: `background: #ffffff`, `foreground: #0f172b`
  - Custom font family: `heading: Montserrat`, `body: Lato / Open Sans`
- [ ] Import Google Fonts di `globals.css` (Montserrat, Lato, Open Sans)
- [ ] Setup `prettier` dengan `prettier-plugin-tailwindcss`
- [ ] Konfigurasi path alias `@/` di `tsconfig.json`
- [ ] Buat `.env.example` dengan template variabel Supabase

**Acceptance Criteria:**
- `npm run dev` berjalan tanpa error
- Font Montserrat & Lato/Open Sans muncul di browser
- Tidak ada konflik versi package

---

### Issue #2 — ⭐ Intro / Loading Screen Animation

**Goal:** Saat pertama kali pengguna mengunjungi website, mereka akan melihat layar intro animasi sebelum konten utama muncul. Ini memberikan kesan profesional dan branded.

**Spesifikasi Visual:**
- **Background:** Putih penuh (`#ffffff`)
- **Teks utama:** `Welcome To XI Kartini 8` — font Montserrat, bold, warna `#0f172b`
- **Subtitle (opsional):** tagline singkat kelas
- **Loading bar:** Garis horizontal berwarna hitam (`#0f172b`) di bawah teks, bergerak dari kiri ke kanan (fill animation)
- **Urutan animasi (sequence):**
  1. Layar putih muncul
  2. Teks `Welcome To XI Kartini 8` fade-in atau slide-up ke tengah layar
  3. Loading bar muncul di bawah teks, fill dari kiri ke kanan selama ±1.5 detik
  4. Setelah loading bar penuh → seluruh intro screen fade-out / slide-up keluar
  5. Konten halaman utama (Landing Page) muncul

**Implementasi:**
- [ ] Buat komponen `IntroScreen.tsx` di `components/intro/`
- [ ] Gunakan **GSAP Timeline** untuk mengatur urutan animasi (bukan CSS biasa)
- [ ] Tambahkan state `isIntroComplete` di `hooks/use-intro.ts`
- [ ] Render `IntroScreen` di `app/layout.tsx` di atas semua konten
- [ ] Setelah animasi selesai, sembunyikan intro dan tampilkan halaman utama
- [ ] Pastikan intro **hanya muncul sekali** per sesi (gunakan `sessionStorage`)

**Acceptance Criteria:**
- Animasi berjalan smooth tanpa jank/lag
- Loading bar fill dari kiri ke kanan dengan durasi yang konsisten
- Intro tidak muncul lagi saat user navigasi antar halaman (hanya di first visit)
- Tampil baik di mobile dan desktop

---

### Issue #3 — Splash Cursor (React Bits)

**Goal:** Menambahkan efek cursor interaktif menggunakan komponen **Splash Cursor** dari React Bits dengan **Rainbow Mode** aktif.

**Tasks:**
- [ ] Install atau salin komponen Splash Cursor dari React Bits ke `components/ui/SplashCursor.tsx`
- [ ] Aktifkan `RAINBOW_MODE=true`
- [ ] Pasang komponen di `app/layout.tsx` (global — aktif di semua halaman)
- [ ] Pastikan komponen **tidak mengganggu interaksi klik** (pointer-events di-handle dengan benar)
- [ ] Nonaktifkan di perangkat mobile/touch (cek `window.matchMedia('(hover: none)')`)

**Referensi:** https://www.reactbits.dev/tools/background-studio?bg=splash-cursor&RAINBOW_MODE=true

**Acceptance Criteria:**
- Efek splash muncul mengikuti gerakan cursor
- Rainbow mode aktif (warna-warni mengikuti cursor)
- Tidak mengganggu klik tombol atau link
- Tidak aktif di layar sentuh (mobile)

---

### Issue #4 — Supabase Integration & Auth System

**Goal:** Menghubungkan aplikasi ke Supabase dan mengimplementasikan sistem autentikasi lengkap.

**Tasks:**
- [ ] Buat Supabase project & setup tabel yang dibutuhkan
- [ ] Buat Supabase browser client (`lib/supabase/client.ts`)
- [ ] Buat Supabase server client untuk SSR (`lib/supabase/server.ts`)
- [ ] Konfigurasi `middleware.ts` — redirect ke `/login` jika belum autentikasi
- [ ] Buat halaman **Login** (Email + Password) dengan validasi Zod
- [ ] Buat halaman **Register** dengan validasi Zod
- [ ] Implementasikan fungsi **Logout**
- [ ] Buat custom hook `use-auth.ts` untuk akses session di client component

**Acceptance Criteria:**
- User bisa register, login, dan logout
- Halaman dashboard tidak bisa diakses tanpa login
- Session persists setelah refresh halaman

---

### Issue #5 — Landing Page & Navbar

**Goal:** Membangun Landing Page yang bersih dan informatif sesuai tema hitam-putih.

**Tasks:**
- [ ] Buat **Navbar** — responsif, sticky, logo kiri + navigasi kanan + tombol CTA Login/Dashboard
- [ ] Buat **Hero Section** — headline besar Montserrat, subheadline, tombol CTA
- [ ] Tambahkan animasi scroll menggunakan GSAP `ScrollTrigger` pada elemen Hero
- [ ] Buat **About/Features Section** — deskripsi singkat kelas atau fitur website
- [ ] Buat **Footer** — nama kelas, tahun, link sosial (opsional)

**Acceptance Criteria:**
- Semua halaman menggunakan warna & font sesuai Design System
- Navbar berfungsi (hamburger menu di mobile)
- Animasi scroll smooth

---

### Issue #6 — Dashboard Page

**Goal:** Halaman dashboard yang hanya bisa diakses oleh user yang sudah login.

**Tasks:**
- [ ] Buat layout Dashboard (Sidebar + konten utama)
- [ ] Tampilkan data user dari Supabase (nama, email, avatar)
- [ ] Implementasikan fitur utama dashboard (sesuaikan kebutuhan kelas)
- [ ] Tombol logout di sidebar atau navbar dashboard

**Acceptance Criteria:**
- Hanya bisa diakses setelah login
- Data user ditampilkan dengan benar
- Layout responsif

---

### Issue #7 — Reusable UI Component Library

**Goal:** Membangun set komponen UI dasar yang konsisten di seluruh aplikasi.

**Components yang dibutuhkan:**
- [ ] `Button` — variant: primary, secondary, outline, ghost
- [ ] `Input` — dengan label, placeholder, error state
- [ ] `Card` — wrapper konten
- [ ] `Badge` — label status
- [ ] `Modal` / `Dialog`
- [ ] `Loading` / `Spinner`
- [ ] Utility `cn()` di `lib/utils.ts` (menggabungkan `clsx` + `tailwind-merge`)

**Acceptance Criteria:**
- Semua komponen memiliki TypeScript props yang jelas
- Menggunakan Tailwind dan design token yang sudah ditetapkan
- Mendukung dark mode (opsional, siapkan strukturnya)

---

## 🔐 Environment Variables

Buat file `.env.local` di root project:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> ⚠️ **JANGAN commit `.env.local` ke Git.** Pastikan sudah ada di `.gitignore`.

---

## 📦 Setup Commands

```bash
# 1. Masuk ke direktori project
cd "PROJECT WEB KELAS V2"

# 2. Install semua dependencies
npm install

# 3. Salin template environment variables
cp .env.example .env.local
# → Isi nilai dari Supabase Dashboard

# 4. Jalankan development server
npm run dev
```

---

## ✅ Definition of Done

Sebuah issue dianggap **selesai** jika:
1. Semua task checklist sudah dicentang ✅
2. Tidak ada TypeScript error (`npm run build` sukses)
3. `npm run dev` berjalan tanpa error
4. Tampilan sesuai Design System (warna, font, spacing)
5. Responsif di mobile dan desktop
6. Kode sudah di-push ke branch dan di-merge via Pull Request

---

## 📝 Notes untuk Developer

- Gunakan **App Router** — semua file ada di folder `app/`
- Tambahkan `'use client'` **hanya** jika komponen butuh: event handler, hooks, atau state
- Data fetching dari Supabase → lakukan di **Server Component** jika memungkinkan
- Animasi GSAP → gunakan `useGSAP()` dari `@gsap/react` (bukan `useEffect` biasa)
- Intro screen hanya muncul **sekali per sesi** — gunakan `sessionStorage`
- Penamaan komponen: **PascalCase** (`IntroScreen.tsx`)
- Penamaan hooks/utils: **kebab-case** (`use-auth.ts`)
- Commit message: `feat:`, `fix:`, `chore:`, `docs:`
