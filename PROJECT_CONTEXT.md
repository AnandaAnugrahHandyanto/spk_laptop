# PROJECT_CONTEXT — SPK PEMILIHAN LAPTOP (TOPSIS & SAW)

## 1. Lokasi Direktori Proyek

`/home/dhochairul/spk-laptop/`

## 2. Tujuan & Fitur Dashboard

Redesign total UI/UX aplikasi SPK Pemilihan Laptop berbasis metode TOPSIS & SAW
menjadi dashboard SaaS premium.

Fitur yang sudah diimplementasikan (dari permintaan user awal):
- Premium AI Decision Intelligence Dashboard
- Konsep: Linear, Vercel, Stripe, Modern SaaS Analytics, Apple-inspired minimal
- Karakter: Modern, Elegan, Futuristik, Minimalis, Profesional, Clean, Premium enterprise
- Palette: Primary Deep Navy #111827, Secondary Slate #334155, Accent Electric Blue #3B82F6,
  Highlight Cyan #06B6D4, Background #F8FAFC, Surface #FFFFFF, Border #E2E8F0,
  Success Emerald, Warning Amber
- Dark Mode + Light Mode
- Sidebar: logo/nama SPK Laptop, 9 menu (Dashboard, Data Kriteria, Data Alternatif, Matriks
  Keputusan, Perhitungan TOPSIS, Perhitungan SAW, Perbandingan Hasil, Ranking Laptop, Pengaturan),
  ikon Lucide, active highlight, collapse/expand, responsive mobile
- Topbar: breadcrumb, search, theme toggle, notification indicator, info metode, responsive
- Dashboard: stat cards (Total Alternatif, Total Kriteria, Metode, Ranking Tertinggi, Status),
  grafik TOPSIS vs SAW, grafik distribusi nilai, ranking 5 terbaik, ringkasan rekomendasi, insight
- Halaman kriteria: tabel modern, badge Benefit/Cost, bobot + % indikator, tambah/edit/hapus, modal form, validasi
- Halaman alternatif: katalog card + tabel, nama/harga/CPU-GPU/RAM/baterai/portabilitas, detail modal, tambah/hapus
- Halaman matrix & perhitungan: X, R, Y, solusi ideal pos/neg, jarak, preferensi, ranking TOPSIS, SAW, perbandingan
- Halaman hasil & rekomendasi: podium 1/2/3, ranking penuh, nilai TOPSIS & SAW, perbandingan, rekomendasi + alasan
- Interaksi: smooth transitions, hover micro, skeleton loading, toast, modal transitions, sidebar animation, button feedback, loading indicators
- Responsive: Desktop 1920px, Laptop 1366px, Tablet, Smartphone Android
- QA: tidak ada TS error, tidak ada build error, tidak ada broken component, tidak ada dummy data, tidak ada horizontal overflow, desain system konsisten

## 3. Struktur File & Folder Penting

- `app/page.tsx` — Client Component utama (App Router, 'use client'), mengelola state data
- `app/layout.tsx` — Root layout (metadata, html lang, dark class init, globals.css import)
- `app/globals.css` — CSS vars light/dark + @layer components (card, btn, input, badge, table-modern, sticky-head, num, section-title, stat-value, divider) + scrollbar + reduced motion
- `tailwind.config.js` — Design tokens (bg, surface, surface-2, line, ink, subtle, accent, highlight, success, warning, danger, sidebar via CSS vars / <alpha-value>), fontFamily, boxShadow (card, card-hover, pop), borderRadius, keyframes (fade-in, slide-in, scale-in, toast-in, count-up), animation
- `components/ui.tsx` — Badge, Card, Button, Input, Select, SectionHead, StatCard, Empty, Modal, Toast
- `components/AppShell.tsx` — useTheme hook, Topbar, Sidebar, AppShell wrapper
- `components/Dashboard.tsx` — Dashboard utama (stat cards, chart TOPSIS vs SAW recharts, distribusi, top5, rekomendasi, insight)
- `components/CriteriaSection.tsx` — Manajemen kriteria & bobot (modal, validasi, badge, %)
- `components/AlternativesSection.tsx` — Katalog card + tabel alternatif (detail modal)
- `components/MatrixSection.tsx` — Matriks X, R, Y (sticky head, alternating row, angka kanan)
- `components/TopsisSection.tsx` — Solusi ideal pos/neg, jarak, preferensi, rank
- `components/SawSection.tsx` — Matriks normalisasi SAW, terbobot, preferensi, rank
- `components/CompareSection.tsx` — Perbandingan TOPSIS vs SAW (Δ rank)
- `components/RankingSection.tsx` — Podium 1/2/3, rekomendasi, ranking lengkap
- `components/SettingsSection.tsx` — Tema, eksport/reset/import JSON
- `lib/nav.ts` — Tab union type, GROUPS, NAV (id,label,group,icon)
- `lib/spk.ts` — Algoritma TOPSIS & SAW, DEFAULT_CRITERIA, DEFAULT_ALTERNATIVES, types (Criteria, Alternative, TOPSISDetails, SAWDetails, SPKResultItem, SPKCalculationResult)
- `lib/storage.ts` — STORAGE_KEY, loadData, saveData, getDefaults, AppData (criteria, alternatives)
- `PROJECT_CONTEXT.md` — file ini (backup context terbaru)

## 4. Seluruh Progres Pengerjaan Terakhir

- Audit struktur project & identifikasi komponen UI ✅
- Tahap 2 design system ✅ (tailwind.config.js + app/globals.css)
- Tahap 3-7: implementasi redesign (single-file page.tsx diganti komponen + AppShell)
- Komponen baru dibuat di `components/`; page.tsx menjadi orchestrator
- Build production sukses (lint + type check lolos, 4/4 static pages)
- Server Next.js production harus berjalan di port 3100 (detached) untuk preview
- Verifikasi visual via browser (viewport 780x437 mobile-like, lalu desktop attempt)
- Backend server saat ini: PID 440708, port 3100, HTTP 200

## 5. File yang Sudah Dibuat / Dimodifikasi

- `tsconfig.json` — root-level compilerOptions, paths @/*, removeConsole dihapus ✅
- `app/page.tsx` — diganti total dengan orchestrator komponen (client component) ✅
- `app/layout.tsx` — ditulis ulang (metadata, viewport, dark class init, antialiased) ✅
- `app/globals.css` — ditulis ulang + @apply fix (btn variants) + sticky-head ✅
- `tailwind.config.js` — ditulis ulang (design tokens) ✅
- `lib/nav.ts` — BARU (Tab, GROUPS, NAV) ✅
- `components/ui.tsx` — BARU (Badge, Card, Button, Input, Select, SectionHead, StatCard, Empty, Modal, Toast) ✅
- `components/AppShell.tsx` — BARU (useTheme, Topbar, Sidebar, AppShell) ✅
- `components/Dashboard.tsx` — BARU ✅
- `components/CriteriaSection.tsx` — BARU ✅
- `components/AlternativesSection.tsx` — BARU ✅
- `components/MatrixSection.tsx` — BARU ✅
- `components/TopsisSection.tsx` — BARU ✅
- `components/SawSection.tsx` — BARU ✅
- `components/CompareSection.tsx` — BARU ✅
- `components/RankingSection.tsx` — BARU ✅
- `components/SettingsSection.tsx` — BARU ✅
- `PROJECT_CONTEXT.md` — BARU (file ini) ✅

## 6. Error yang Masih Tersisa

- Server Next.js production kadang mati secara tiba-tiba saat browser tool dipakai (detached process cleanup). Saat ini server jalan (PID 440708, HTTP 200).
- Browser tool session kadang gagal load halaman (connection error) saat server mati; perlu restart.
- Tidak ada error TypeScript / build; build sukses.

## 7. Status Server Next.js dan Port 3100

- Server: `next-server (v14.2.0)` PID 440708
- Port: 3100 LISTEN (0.0.0.0:*)
- URL: `http://127.0.0.1:3100/`
- HTTP: 200 OK
- Log: `/home/dhochairul/spk-laptop/.next/server-run.log`
- PID file: `/home/dhochairul/spk-laptop/.next/server.pid`

## 8. PID Server Terakhir dan Lokasi Log

- PID terakhir: 440708
- Log: `/home/dhochairul/spk-laptop/.next/server-run.log`

## 9. Langkah Pengerjaan Berikutnya

1. Verifikasi visual desktop (viewport 1920x1080) via browser, ambil screenshot dashboard.
2. Jika ada masalah visual, perbaiki terarah, lalu rebuild + restart server.
3. Jika lolos, lakukan verifikasi akhir dan berikan laporan FINAL.

## 10. Instruksi Penting yang Tidak Boleh Terlewat

- Jangan menjalankan `npm run build` ulang jika tidak ada perubahan kode.
- Jangan mengubah algoritma TOPSIS dan SAW.
- Jangan mengulang command terminal identik berkali-kali.
- Jangan menghapus / menimpa / mereset file project yang sudah ada.
- Jangan mengubah konfigurasi sistem tanpa persetujuan.
- Prioritaskan penyelesaian dan jangan buang-buang waktu.
