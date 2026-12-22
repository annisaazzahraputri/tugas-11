# Backend LaundryKu

```bash
npm install
cp .env.example .env
# isi DATABASE_URL dari Neon dan JWT_SECRET yang kuat
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

API awal:
- `POST /auth/register` body `{ "name", "email", "password" }`
- `POST /auth/login` body `{ "email", "password" }` → `accessToken`
- `GET /orders` dengan `Authorization: Bearer <token>`
- `POST /orders` dengan token; body `{ "customer", "service", "weightKg", "pricePerKg", "notes?" }`
- `PATCH /orders/:id` dengan token
- `DELETE /orders/:id` dengan token
- `POST /ai/laundry-draft` dengan token (stub; implementasi provider AI menjadi pekerjaan Pekan 13)

Sebelum production: ganti secret default, gunakan env yang aman, tambahkan rate limiting login, validasi kepemilikan record yang lebih eksplisit, dan uji semua endpoint.
