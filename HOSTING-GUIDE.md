# 🚀 Panduan Hosting

## Cara Host Website Ini (Gratis)

### Opsi 1: Netlify (Paling Mudah) ⭐

1. **Kompres folder project** jadi ZIP
   - Klik kanan folder project → "Compress to ZIP"

2. **Buka Netlify**
   - Kunjungi [netlify.com](https://www.netlify.com/)
   - Sign up pakai GitHub/Google

3. **Deploy**
   - Drag & drop file ZIP ke dashboard Netlify
   - Atau klik "Add new site" → "Deploy manually"
   - Tunggu 30 detik, website langsung online!

4. **Custom Domain (Opsional)**
   - Settings → Domain management
   - Add custom domain

---

### Opsi 2: Vercel

1. Push project ke GitHub
2. Login [vercel.com](https://vercel.com)
3. Import project dari GitHub
4. Deploy otomatis

---

### Opsi 3: GitHub Pages

1. Buat repository baru di GitHub
2. Upload semua file
3. Settings → Pages
4. Source: Deploy from branch (main)
5. Website aktif di `username.github.io/nama-repo`

---

## ⚠️ Penting: Update Webhook Discord

Sebelum hosting, **jangan lupa** update webhook URL:

1. Buka file `js/tracker.js`
2. Ganti URL ini dengan webhook Discord kamu:

```javascript
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/XXXXXXXX/XXXXXXXXXXXXXXXXXXXXXXXX';
```

### Cara Dapatkan Webhook Discord:

1. Buka Discord server kamu
2. Server Settings → Integrations → Webhooks
3. New Webhook
4. Pilih channel
5. Copy Webhook URL
6. Paste ke file tracker.js

---

## 📱 Test Tracking

Setelah deploy:
1. Buka website
2. Cek Discord channel
3. Harusnya muncul notifikasi:
   ```
   🎉 Website Dibuka!
   Seseorang baru saja membuka 🎁 Opening Page
   ```

---

## 🔧 Struktur File

```
├── index.html          ← Landing page (cute)
├── home.html           ← Home (dark)
├── prepare.html        ← Warning page
├── message.html        ← Playlist + surat
├── final.html          ← Pemberitahuan
├── css/
│   └── style.css       ← Semua style
├── js/
│   ├── tracker.js      ← Discord webhook tracker
│   └── main.js
├── Perlengkapan/
│   └── music/          ← File MP3
└── HOSTING-GUIDE.md    ← File ini
```

---

## 🎵 Setup Lagu

Jangan lupa taruh file MP3 di folder:
```
Perlengkapan/music/
├── lagu1.mp3
├── lagu2.mp3
└── lagu3.mp3
```

Judul lagu otomatis dari nama file!

---

## 💡 Tips

- **Custom domain gratis**: Netlify & Vercel kasih subdomain gratis
- **HTTPS otomatis**: Semua platform udah include SSL
- **CDN global**: Website cepat diakses dari mana aja
- **Ga perlu server**: Semua static file, ga butuh backend

---

**Selamat hosting! 🎉**
