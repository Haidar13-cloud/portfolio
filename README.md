# Portofolio Haidar Yahya

React 18 + Vite + TypeScript + Tailwind CSS v4 + komponen bergaya shadcn/ui (Radix).

## Menjalankan
```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil produksi ke dist/
```

## Mengubah konten
Semua teks (profil, skills, proyek, pengalaman) ada di `src/data/portfolio.ts`.

## Aset
- CV: letakkan di `public/assets/docs/cv.pdf`
- Foto & gambar proyek: letakkan di `public/assets/img/`, lalu ganti blok placeholder
  di `src/pages/Home.tsx` dan `src/pages/ProjectDetail.tsx` (ada komentar petunjuk).

## Deploy ke GitHub Pages
Isi folder `dist/` dapat di-upload langsung. Router memakai HashRouter (`/#/projects`),
jadi tidak perlu konfigurasi redirect.

## Struktur
- `src/components/ui/` button, card, badge, sheet (gaya shadcn/ui)
- `src/components/` Layout (header, footer) dan komponen bersama
- `src/pages/` Home, About, Skills, Projects, ProjectDetail, Experience
