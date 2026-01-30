# ⚡ Quick Reference - Deployment Commands

## 🔥 Super Quick Deploy (Copy-Paste Ready)

### 1️⃣ Push to GitHub
```bash
cd d:\mynotion-workspace\backend-api
git add .
git commit -m "Ready for deployment ✨"
git push origin main
```

---

## 🌐 Environment Variables (Copy ini ke hosting platform)

```env
NODE_ENV=production
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.YOUR_PROJECT.supabase.co:5432/postgres
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY_HERE
JWT_SECRET=YOUR_RANDOM_SECRET_32_CHARACTERS
JWT_EXPIRES_IN=7d
```

📍 **Cara Dapat dari Supabase:**
- Dashboard → Settings → API
- Dashboard → Settings → Database (Connection String, pilih "Direct Connection")

---

## 🎨 Render.com - Quick Setup

**Build Command:**
```bash
npm install && npm run build && npx prisma generate
```

**Start Command:**
```bash
npm run start:prod
```

**Region:** Singapore  
**Instance Type:** Free

---

## 🚂 Railway.app - Quick Setup

Railway akan auto-detect NestJS.

**Yang Perlu Di-set:**
- Environment Variables (lihat di atas)
- Generate domain di Settings → Domains

---

## ✅ Test Deployment

```bash
# Ganti YOUR_APP dengan nama app Anda
curl https://YOUR_APP.onrender.com/api/schedules

# Atau
curl https://YOUR_APP-production.up.railway.app/api/schedules
```

**Expected Response:**
```json
{
  "schedules": []
}
```

atau jika sudah ada data:
```json
{
  "schedules": [
    {
      "id": "...",
      "title": "...",
      ...
    }
  ]
}
```

---

## 🔧 Update Flutter App

**File:** `mobile_app/lib/core/services/api_service.dart`

```dart
class ApiService {
  // Ganti URL ini dengan deployed URL
  static const String baseUrl = 'https://YOUR_APP.onrender.com/api';
  
  // atau
  static const String baseUrl = 'https://YOUR_APP-production.up.railway.app/api';
}
```

Kemudian rebuild Flutter app:
```bash
cd d:\mynotion-workspace\mobile_app
flutter run
```

---

## 🐛 Quick Troubleshooting

### ❌ Build Gagal
```bash
# Cek di dashboard → Logs
# Biasanya karena:
# - Environment variables kurang
# - DATABASE_URL salah format
```

### ❌ Health Check Failed
```bash
# Test lokal dulu:
npm run start:prod
curl http://localhost:3000/api/schedules
```

### ❌ Database Connection Error
```bash
# Pastikan DATABASE_URL pakai "Direct Connection"
# BUKAN "Pooler" atau "Session Pooling"
# Format: postgresql://postgres:PASSWORD@db.xxx.supabase.co:5432/postgres
```

---

## 📱 Platform Dashboards

- **Render:** https://dashboard.render.com
- **Railway:** https://railway.app/dashboard  
- **Supabase:** https://app.supabase.com
- **GitHub:** https://github.com

---

## 🎯 Deployment Timeline

```
Push to GitHub (2 min)
    ↓
Create Web Service (5 min)
    ↓
Set Environment Variables (3 min)
    ↓
Deploy & Build (5-10 min)
    ↓
Test API (1 min)
    ↓
Update Flutter App (2 min)
    ↓
✅ DONE! (Total: ~20-30 menit)
```

---

## 📚 Full Documentation

Lihat file lengkap:
- **`DEPLOYMENT_GUIDE.md`** - Panduan detail
- **`DEPLOYMENT_CHECKLIST.md`** - Checklist pre-deploy
- **`DEPLOYMENT_SUMMARY.md`** - Ringkasan lengkap

---

Made with ❤️ for easy deployment 🚀
