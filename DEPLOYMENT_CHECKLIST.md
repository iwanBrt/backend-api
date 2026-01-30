# 📋 Pre-Deployment Checklist

## ✅ Checklist Sebelum Deploy

### 1. Security & Configuration
- [x] `process.env.PORT` sudah digunakan di main.ts
- [x] Semua credentials ada di environment variables (tidak hardcoded)
- [x] File `.env` sudah di-gitignore
- [x] File `.env.example` sudah ada untuk referensi

### 2. Database Configuration
- [ ] DATABASE_URL sudah siap dari Supabase
- [ ] Format DATABASE_URL: `postgresql://postgres:[password]@db.xxx.supabase.co:5432/postgres`
- [ ] Connection pooling disabled untuk Prisma (gunakan direct connection)
- [ ] Test koneksi database lokal berhasil

### 3. Build & Dependencies
- [x] `package.json` memiliki script `start:prod`
- [x] `package.json` memiliki script `postinstall` untuk Prisma
- [x] Semua dependencies ada di `dependencies` (bukan devDependencies)
- [x] Build command tested locally: `npm run build`

### 4. Deployment Files
- [x] `render.yaml` created ✅
- [x] `railway.json` created ✅
- [x] `Procfile` created ✅
- [x] `DEPLOYMENT_GUIDE.md` created ✅

### 5. Git & GitHub
- [ ] Repository sudah dibuat di GitHub
- [ ] Kode sudah di-push ke GitHub
- [ ] Branch `main` sudah ada
- [ ] `.gitignore` sudah benar (exclude .env, node_modules, dist)

### 6. Environment Variables to Set on Hosting Platform

Siapkan nilai-nilai ini:

```
NODE_ENV=production
DATABASE_URL=postgresql://postgres:[YOUR_PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
SUPABASE_URL=https://[PROJECT].supabase.co
SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
JWT_SECRET=[RANDOM_STRING_32_CHARS]
JWT_EXPIRES_IN=7d
```

⚠️ **JANGAN COMMIT FILE .env KE GITHUB!**

### 7. Post-Deployment
- [ ] Deployment berhasil (cek logs)
- [ ] Health check pass
- [ ] Test endpoint: `GET /api/schedules`
- [ ] Test CRUD operations
- [ ] Update Flutter app dengan production URL
- [ ] Monitor error logs

---

## 🚀 Quick Start Commands

### Push to GitHub
```bash
cd d:\mynotion-workspace\backend-api
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Test Build Locally (Optional)
```bash
npm install
npm run build
npm run start:prod
```

### Test Deployment URL
```bash
# Ganti dengan URL Anda setelah deploy
curl https://your-app.onrender.com/api/schedules
```

---

## 📌 Quick Links

- **Render Dashboard:** https://dashboard.render.com
- **Railway Dashboard:** https://railway.app/dashboard
- **Supabase Dashboard:** https://app.supabase.com
- **GitHub Repository:** https://github.com/YOUR_USERNAME/YOUR_REPO

---

## ✨ Ready to Deploy!

Jika semua checklist di atas sudah ✅, Anda siap deploy! 

**Pilih salah satu:**
1. **Render.com** (Rekomendasi) - Free forever, stable
2. **Railway.app** - Modern UI, $5/month credit

Ikuti panduan lengkap di **`DEPLOYMENT_GUIDE.md`** 📖
