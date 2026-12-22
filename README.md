# LaundryKu
Aplikasi manajemen layanan laundry untuk melanjutkan tugas Web Tahap/Pekan 11–14.

## Stack
- Frontend: React + Vite
- Backend: NestJS
- Database: Neon PostgreSQL
- ORM: Prisma
- Auth: JWT + bcrypt
- Testing: Jest (backend) dan Vitest (frontend, dapat ditambahkan)
- AI: Gemini API (endpoint backend; API key tidak boleh di frontend)
- Deployment target: Vercel (frontend) + Render (backend)

## Persiapan
1. Install Node.js LTS.
2. Buat database project di Neon, lalu salin connection string ke `backend/.env` berdasarkan `.env.example`.
3. Jalankan backend dan frontend sesuai README masing-masing.

## Cakupan tugas
- Pekan 11: register/login, hash bcrypt, JWT Bearer guard, Helmet, CRUD pesanan.
- Pekan 12: unit test fungsi murni, Lighthouse sebelum/sesudah, optimisasi frontend.
- Pekan 13: endpoint AI terproteksi, validasi input, normalisasi output, human-in-the-loop.
- Pekan 14: deploy, environment variables, database production, CORS, dokumentasi kendala.

> Catatan: Ini starter project. Kredensial Neon, Gemini, dan URL production harus diisi sendiri. Bukti screenshot, hasil test, skor Lighthouse, dan URL deployment harus berasal dari pengujian/deployment nyata, bukan dibuat-buat.
