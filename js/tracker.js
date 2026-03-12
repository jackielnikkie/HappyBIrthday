/**
 * Discord Webhook Tracker
 * Kirim notifikasi saat website dibuka
 */

// ========================================
// KONFIGURASI DISCORD WEBHOOK
// ========================================
// Ganti URL ini dengan webhook Discord kamu
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1453336097957351456/IZteCtWdfwjkDXAXWGjtoxr5TvV-QXJ7EPVJU1p2KWXJoBW5l0wEbfj_Ts6-cmj4fsi7';

// Enable/disable tracking
const TRACKING_ENABLED = true;

// ========================================
// TRACKING FUNCTION
// ========================================

async function sendDiscordLog(pageName) {
    if (!TRACKING_ENABLED) return;
    if (!DISCORD_WEBHOOK_URL.includes('discord.com')) {
        console.log('Webhook URL belum diatur');
        return;
    }

    // Cek apakah sudah pernah kirim log dalam 5 menit terakhir (hindari spam refresh)
    const lastLog = localStorage.getItem('lastDiscordLog_' + pageName);
    const now = Date.now();
    if (lastLog && (now - parseInt(lastLog)) < 300000) {
        return; // Skip kalau kurang dari 5 menit
    }
    localStorage.setItem('lastDiscordLog_' + pageName, now.toString());

    // Data yang akan dikirim
    const data = {
        username: '🎁 Birthday Tracker',
        avatar_url: 'https://cdn-icons-png.flaticon.com/512/1041/1041916.png',
        embeds: [{
            title: '🎉 Website Dibuka!',
            description: `Seseorang baru saja membuka **${pageName}**`,
            color: 0xff69b4, // Warna pink
            fields: [
                {
                    name: '📄 Halaman',
                    value: pageName,
                    inline: true
                },
                {
                    name: '🕐 Waktu',
                    value: new Date().toLocaleString('id-ID'),
                    inline: true
                },
                {
                    name: '📱 Device',
                    value: navigator.userAgent.includes('Mobile') ? 'Mobile 📱' : 'Desktop 💻',
                    inline: true
                },
                {
                    name: '🌐 Browser',
                    value: getBrowserName(),
                    inline: true
                },
                {
                    name: '🔗 Referrer',
                    value: document.referrer || 'Langsung',
                    inline: false
                }
            ],
            footer: {
                text: 'Birthday Gift Tracker'
            },
            timestamp: new Date().toISOString()
        }]
    };

    try {
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            console.log('✅ Log terkirim ke Discord');
        } else {
            console.log('❌ Gagal kirim log:', response.status);
        }
    } catch (error) {
        console.log('❌ Error:', error);
    }
}

// Helper: Deteksi browser
function getBrowserName() {
    const ua = navigator.userAgent;
    if (ua.includes('Chrome')) return 'Chrome';
    if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Edge')) return 'Edge';
    if (ua.includes('Opera')) return 'Opera';
    return 'Unknown';
}

// Auto-send log saat page load
// Page name akan di-set di masing-masing HTML
document.addEventListener('DOMContentLoaded', () => {
    const pageName = document.body.dataset.page || 'Unknown Page';
    sendDiscordLog(pageName);
});
