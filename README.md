<<<<<<< HEAD
# 🎁 Birthday Gift Website

Website ucapan ulang tahun dengan tema dual:
- **Opening Page**: Cute & Playful (gift box)
- **Other Pages**: Dark Minimal (white accent)

## ✨ Fitur Spesial

### 🔔 Discord Webhook Tracking
Setiap kali website dibuka, otomatis kirim log ke Discord!
- Halaman yang dibuka
- Waktu & tanggal
- Device (Mobile/Desktop)
- Browser yang digunakan

## 📁 Struktur File

```
├── index.html          ← Opening (CUTE)
├── home.html           ← Home dengan photo slider
├── prepare.html        ← Warning page
├── message.html        ← Playlist MP3 + Multi-page letter
├── final.html          ← Pemberitahuan penutupan
├── css/style.css       ← Semua style
├── js/
│   ├── tracker.js      ← Discord webhook tracker ⭐
│   └── main.js
├── Perlengkapan/music/ ← Taruh file MP3 di sini
└── HOSTING-GUIDE.md    ← Panduan hosting
```

## 🚀 Cara Hosting

Lihat file **HOSTING-GUIDE.md** untuk panduan lengkap!

**Ringkasnya:**
1. Kompres folder jadi ZIP
2. Upload ke Netlify (drag & drop)
3. Website langsung online!

## 🔧 Setup Discord Webhook

1. Buka `js/tracker.js`
2. Ganti URL webhook:
```javascript
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/XXXX/XXXX';
```
3. Cara dapet webhook: Discord Server → Settings → Integrations → Webhooks

## 📝 Cara Edit Konten

### Foto (home.html)
```javascript
const photos = [
    'URL_FOTO_1',
    'URL_FOTO_2'
];
```

### Playlist (message.html)
```javascript
const musicFiles = [
    'Perlengkapan/music/nama-lagu.mp3'
];
```
**Judul otomatis** dari nama file!

### Pesan Surat (message.html)
Edit di bagian `letter-page`

### Tanggal Penutupan (final.html)
```javascript
const shutdownDate = new Date('2024-12-31T23:59:59');
```

## 🎨 Fitur Website

| Page | Fitur |
|------|-------|
| Opening | Gift box 3D cute, confetti |
| Home | Photo slider (swipe), blur effect |
| Prepare | Warning message |
| Message | MP3 player, multi-page letter |
| Final | Pemberitahuan penutupan |

## 🎵 Setup Lagu

1. Buat folder: `Perlengkapan/music/`
2. Taruh file MP3
3. Update array di `message.html`
4. Judul otomatis dari nama file

Contoh: `Taylor-Swift-Lover.mp3` → **Taylor Swift Lover**

## 🖤 Tema

- Background: `#0a0a0a` (hitam pekat)
- Accent: White/Gray
- Minimal & clean

## ⚠️ Catatan Penting

- Autoplay audio mungkin diblokir browser
- User harus klik play manual
- Tracking aktif 5 menit sekali (hindari spam)

---

**Siap di-hosting! Lihat HOSTING-GUIDE.md 🚀**
=======
# HappyBIrthday
>>>>>>> 664ebc6ef4671e3ff472bc24264cfe92433482fd
