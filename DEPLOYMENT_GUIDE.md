# 🚀 Deployment Guide - MyNotion Backend API

## 📋 Daftar Isi
- [Persiapan Sebelum Deploy](#persiapan-sebelum-deploy)
- [Deploy ke Render.com](#deploy-ke-rendercom)
- [Deploy ke Railway.app](#deploy-ke-railwayapp)
- [Troubleshooting](#troubleshooting)

---

## ✅ Persiapan Sebelum Deploy

### 1. **Pastikan Kode Sudah di GitHub**

Jika belum, jalankan:

```bash
cd d:\mynotion-workspace\backend-api
git init
git add .
git commit -m "Initial commit - Ready for deployment"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

> **Ganti `USERNAME/REPO-NAME`** dengan username GitHub Anda dan nama repository yang Anda buat.

### 2. **Siapkan Environment Variables**

Anda akan memerlukan nilai-nilai berikut (dari file `.env` Anda saat ini):

```
DATABASE_URL=your-supabase-database-url
SUPABASE_URL=your-supabase-project-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
JWT_SECRET=your-secret-key-for-jwt
```

⚠️ **PENTING:** 
- `DATABASE_URL` harus menggunakan **Supabase Postgres Connection String** (format: `postgresql://postgres:[password]@[host]:[port]/postgres`)
- Dapatkan connection string dari Supabase Dashboard → Settings → Database

---

## 🎨 Deploy ke Render.com (REKOMENDASI)

### Kelebihan Render:
- ✅ Free tier tanpa batas waktu
- ✅ Auto-deploy dari GitHub
- ✅ SSL certificate gratis
- ✅ 750 jam free per bulan
- ✅ Support build command custom

### Langkah-langkah:

#### 1. Buat Akun di Render.com
- Kunjungi: https://render.com
- Sign up dengan GitHub account Anda

#### 2. Create New Web Service
1. Klik **"New +"** → **"Web Service"**
2. Connect repository GitHub Anda
3. Pilih repository `backend-api` Anda

#### 3. Konfigurasi Deployment

**Basic Settings:**
- **Name:** `mynotion-backend` (atau nama lain)
- **Region:** Singapore (terdekat dengan Indonesia)
- **Branch:** `main`
- **Root Directory:** `.` (atau kosongkan)
- **Runtime:** `Node`

**Build & Deploy:**
- **Build Command:** 
  ```
  npm install && npm run build && npx prisma generate
  ```
- **Start Command:**
  ```
  npm run start:prod
  ```

**Instance Type:**
- Pilih **"Free"**

#### 4. Set Environment Variables

Klik **"Advanced"** → **"Add Environment Variable"**, tambahkan satu per satu:

| Key | Value | Note |
|-----|-------|------|
| `NODE_ENV` | `production` | |
| `PORT` | `10000` | Render default port |
| `DATABASE_URL` | `postgresql://...` | Dari Supabase |
| `SUPABASE_URL` | `https://xxx.supabase.co` | Dari Supabase |
| `SUPABASE_ANON_KEY` | `eyJhbG...` | Dari Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbG...` | Dari Supabase |
| `JWT_SECRET` | `your-random-secret-123` | Generate random string |
| `JWT_EXPIRES_IN` | `7d` | |

#### 5. Deploy!
- Klik **"Create Web Service"**
- Tunggu build process (5-10 menit)
- Setelah deploy sukses, Anda akan mendapatkan URL: `https://mynotion-backend.onrender.com`

#### 6. Test API
```bash
curl https://mynotion-backend.onrender.com/api/schedules
```

---

## 🚂 Deploy ke Railway.app (ALTERNATIF)

### Kelebihan Railway:
- ✅ Interface lebih modern
- ✅ $5 free credit per bulan
- ✅ Auto-deploy dari GitHub
- ✅ Built-in database option

### Langkah-langkah:

#### 1. Buat Akun di Railway.app
- Kunjungi: https://railway.app
- Sign in dengan GitHub

#### 2. Create New Project
1. Klik **"New Project"**
2. Pilih **"Deploy from GitHub repo"**
3. Pilih repository `backend-api` Anda

#### 3. Konfigurasi Deployment

Railway akan otomatis detect NestJS project.

**Tambahkan Environment Variables:**
1. Klik tab **"Variables"**
2. Tambahkan satu per satu seperti di Render (tanpa `PORT`, Railway auto-set)

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | `postgresql://...` |
| `SUPABASE_URL` | `https://xxx.supabase.co` |
| `SUPABASE_ANON_KEY` | `eyJhbG...` |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbG...` |
| `JWT_SECRET` | `your-random-secret-123` |
| `JWT_EXPIRES_IN` | `7d` |

#### 4. Generate Domain
1. Klik tab **"Settings"**
2. Scroll ke **"Domains"**
3. Klik **"Generate Domain"**
4. Anda akan mendapat URL seperti: `https://mynotion-backend-production.up.railway.app`

#### 5. Deploy Otomatis
- Railway akan langsung deploy
- Cek tab **"Deployments"** untuk melihat progress

---

## 🔧 Update API URL di Flutter App

Setelah deploy sukses, update `api_service.dart` di Flutter app Anda:

```dart
// lib/core/services/api_service.dart

final apiUrl = 'https://mynotion-backend.onrender.com/api'; // Ganti dengan URL Anda
// atau
final apiUrl = 'https://mynotion-backend-production.up.railway.app/api';
```

---

## 🐛 Troubleshooting

### Error: "Prisma Client could not be generated"
**Solusi:** Pastikan command build sudah include `npx prisma generate`:
```bash
npm install && npm run build && npx prisma generate
```

### Error: "DATABASE_URL not found"
**Solusi:** 
1. Cek environment variables di dashboard hosting
2. Pastikan `DATABASE_URL` format benar: `postgresql://user:password@host:port/database`
3. Gunakan Supabase connection string **direct connection**, bukan pooler

### Error: "Port already in use"
**Solusi:** Hosting platform sudah set PORT otomatis. Pastikan di `main.ts` menggunakan:
```typescript
const port = process.env.PORT ?? 3000;
```

### Error: "Health check failed"
**Solusi:** Pastikan endpoint `/api/schedules` bisa diakses tanpa auth:
- Test locally: `curl http://localhost:3000/api/schedules`
- Periksa apakah ada middleware auth yang block

### Deployment Lambat
**Tips:**
- Render free tier memiliki cold start (15-30 detik pertama kali)
- Railway lebih cepat tapi credit terbatas
- Pertimbangkan upgrade ke paid plan jika perlu

---

## 📝 Catatan Penting

### CORS Configuration
Saat production, update CORS di `main.ts`:

```typescript
app.enableCors({
  origin: ['https://your-flutter-web-app.com', 'http://localhost:*'], 
  credentials: true,
});
```

### Database Migrations
Jika ada perubahan schema Prisma:
1. Update `schema.prisma`
2. Push to GitHub
3. Auto-deploy akan run `prisma generate`
4. Jalankan migration manual di Supabase Studio

### Monitoring
- **Render:** Cek logs di dashboard → Logs tab
- **Railway:** Cek logs di dashboard → Deployments → View Logs

---

## 🎉 Selesai!

Jika semua berjalan lancar, backend API Anda sudah online dan bisa diakses dari mana saja!

**Test URL:**
```
GET https://YOUR-APP-URL/api/schedules
```

**Next Steps:**
1. Update Flutter app dengan URL production
2. Test semua fitur (create, read, update, delete schedules)
3. Monitor logs untuk error
4. Tambahkan custom domain (opsional)

---

## 📞 Support

Jika ada masalah:
- Render Docs: https://docs.render.com
- Railway Docs: https://docs.railway.app
- Prisma Troubleshooting: https://www.prisma.io/docs/guides/deployment
