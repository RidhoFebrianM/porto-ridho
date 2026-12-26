# Portfolio — Next.js

Website portofolio personal monokrom dengan foto hero dan daftar skill berbentuk keycap keyboard.
Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion, Lenis.

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # opsional, untuk form kontak
npm run dev                  # http://localhost:3000
npm run build                # cek build produksi
```

## Mengganti data

Semua konten ada di **`src/data/portfolio.ts`**: profil, kontak, pendidikan, interests, skills, projects, experience, sertifikat, dan menu. Cari komentar `TODO` untuk bagian yang masih placeholder.

- **Skill**: setiap skill butuh ikon dari [react-icons](https://react-icons.github.io/react-icons) (set `Si` = Simple Icons) dan warna keycap. Tambahkan import di bagian atas file, misalnya `import { SiDocker } from "react-icons/si"`, lalu `{ name: "Docker", category: "Tools", icon: SiDocker, color: "#2496ED" }`. Maksimal 15 skill (satu huruf per keycap, lihat `LETTERS` di `Skills.tsx`).
- **Project**: `slug` menjadi URL halaman detail `/projects/<slug>`. Taruh thumbnail di `public/images/projects/`.
- **Sertifikat**: taruh gambar di `public/images/certificates/`.
- **CV**: ganti `public/cv/cv.pdf`.
- **Domain**: ubah `profile.siteUrl` agar sitemap, robots, dan Open Graph memakai URL yang benar.

## Foto hero

Taruh PNG tanpa latar (transparan) di `public/images/`, lalu sesuaikan `profile.photo` di `src/data/portfolio.ts`. Pakai nama file baru tiap ganti foto supaya tidak kena cache browser. Kalau rasionya bukan 842×1082, ubah juga `width`/`height` di `Hero.tsx`.

## Form kontak (Formspree)

1. Daftar di [formspree.io](https://formspree.io), buat form baru, lalu salin ID-nya (contoh `https://formspree.io/f/abcdwxyz` → `abcdwxyz`).
2. Lokal: isi `NEXT_PUBLIC_FORMSPREE_ID=abcdwxyz` di `.env.local`.
3. Vercel: **Project → Settings → Environment Variables**, tambahkan `NEXT_PUBLIC_FORMSPREE_ID`, lalu redeploy.

Kalau variabel ini kosong, tombol kirim membuka aplikasi email pengunjung ke alamat di `contact.email`.

## Deploy ke Vercel

**Lewat GitHub (disarankan):** push repo ke GitHub → [vercel.com/new](https://vercel.com/new) → import repo → Deploy. Framework terdeteksi otomatis, dan setiap push berikutnya akan auto-deploy.

**Lewat CLI:**

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

Setelah dapat domain, perbarui `profile.siteUrl` di `portfolio.ts`.

## Aksesibilitas & performa

- Tema gelap default. Toggle terang/gelap disimpan di `localStorage`; kalau belum pernah dipilih, mengikuti `prefers-color-scheme`.
- `prefers-reduced-motion`: animasi, smooth scroll, custom cursor, dan preloader dimatikan.
- Ada link "Skip to main content", fokus keyboard yang terlihat, dan alt text di semua gambar.
- Section bawah di-split jadi chunk terpisah.
