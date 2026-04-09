// ============================================
// Admin Dashboard - JavaScript
// ============================================

const DEFAULT_CREDENTIALS = { username: 'admin', password: 'admin123' };

const DEFAULT_DATA = {
    profile: {
        name: 'Geovanna Santos',
        username: 'Gee_santos',
        bio: 'O lado que não vai para o Instagram😏 Você já me acompanha... agora vem me ver sem filtros 😈 🌸 Conteúdo sensual & explícito + exclusivo 🔥 Posts TODOS os dias 💬 Online no chat 🎥 Lives exclusivas toda semana 🎁 Conteúdo especial para assinantes fiéis ❤️ Sou muito grata por cada um de vocês!',
        avatarUrl: 'assets/avatar.png',
        bannerUrl: 'assets/banner.png'
    },
    stats: {
        photos: 534,
        videos: 85,
        locked: 30,
        likes: '2.4K'
    },
    plans: [
        { period: '1 mês', price: 50.00, discount: '' },
        { period: '3 meses', price: 142.50, discount: '5% off' },
        { period: '6 meses', price: 270.00, discount: '10% off' }
    ],
    pix: {
        keyType: 'email',
        key: '',
        recipientName: 'Geovanna Santos',
        city: 'SAO PAULO'
    },
    social: {
        instagram: '',
        twitter: '',
        tiktok: ''
    },
    content: {
        posts: 270,
        media: 619
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        showDashboard();
    }

    // Login Form
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;

        const creds = JSON.parse(localStorage.getItem('privacyAdminCreds')) || DEFAULT_CREDENTIALS;

        if (username === creds.username && password === creds.password) {
            sessionStorage.setItem('adminLoggedIn', 'true');
            showDashboard();
        } else {
            document.getElementById('login-error').style.display = 'block';
            document.getElementById('login-password').value = '';
        }
    });

    // Logout
    document.getElementById('btn-logout').addEventListener('click', () => {
        sessionStorage.removeItem('adminLoggedIn');
        document.getElementById('admin-dashboard').style.display = 'none';
        document.getElementById('login-screen').style.display = 'flex';
    });

    // Save Button
    document.getElementById('btn-save').addEventListener('click', saveSettings);

    // File Uploads
    setupFileUpload('avatar-input', 'avatar-preview');
    setupFileUpload('banner-input', 'banner-preview');
});

function showDashboard() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'block';
    loadSettings();
}

function setupFileUpload(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert('A imagem deve ter no máximo 5MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (ev) => {
            preview.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function loadSettings() {
    const data = JSON.parse(localStorage.getItem('privacyData')) || DEFAULT_DATA;

    // Profile
    document.getElementById('profile-name').value = data.profile?.name || DEFAULT_DATA.profile.name;
    document.getElementById('profile-username').value = data.profile?.username || DEFAULT_DATA.profile.username;
    document.getElementById('profile-bio').value = data.profile?.bio || DEFAULT_DATA.profile.bio;

    if (data.profile?.avatarUrl) {
        document.getElementById('avatar-preview').src = data.profile.avatarUrl;
    }
    if (data.profile?.bannerUrl) {
        document.getElementById('banner-preview').src = data.profile.bannerUrl;
    }

    // Stats
    document.getElementById('stat-photos').value = data.stats?.photos ?? DEFAULT_DATA.stats.photos;
    document.getElementById('stat-videos').value = data.stats?.videos ?? DEFAULT_DATA.stats.videos;
    document.getElementById('stat-locked').value = data.stats?.locked ?? DEFAULT_DATA.stats.locked;
    document.getElementById('stat-likes').value = data.stats?.likes ?? DEFAULT_DATA.stats.likes;

    // Plans
    const plans = data.plans || DEFAULT_DATA.plans;
    for (let i = 0; i < 3; i++) {
        document.getElementById(`plan-${i + 1}-period`).value = plans[i]?.period || '';
        document.getElementById(`plan-${i + 1}-price`).value = plans[i]?.price || 0;
        document.getElementById(`plan-${i + 1}-discount`).value = plans[i]?.discount || '';
    }

    // PIX
    document.getElementById('pix-key-type').value = data.pix?.keyType || DEFAULT_DATA.pix.keyType;
    document.getElementById('pix-key').value = data.pix?.key || '';
    document.getElementById('pix-name').value = data.pix?.recipientName || DEFAULT_DATA.pix.recipientName;
    document.getElementById('pix-city').value = data.pix?.city || DEFAULT_DATA.pix.city;

    // Social
    document.getElementById('social-instagram').value = data.social?.instagram || '';
    document.getElementById('social-twitter').value = data.social?.twitter || '';
    document.getElementById('social-tiktok').value = data.social?.tiktok || '';

    // Content
    document.getElementById('content-posts').value = data.content?.posts ?? DEFAULT_DATA.content.posts;
    document.getElementById('content-media').value = data.content?.media ?? DEFAULT_DATA.content.media;
}

function saveSettings() {
    const avatarPreview = document.getElementById('avatar-preview');
    const bannerPreview = document.getElementById('banner-preview');

    const data = {
        profile: {
            name: document.getElementById('profile-name').value,
            username: document.getElementById('profile-username').value,
            bio: document.getElementById('profile-bio').value,
            avatarUrl: avatarPreview.src,
            bannerUrl: bannerPreview.src
        },
        stats: {
            photos: parseInt(document.getElementById('stat-photos').value) || 0,
            videos: parseInt(document.getElementById('stat-videos').value) || 0,
            locked: parseInt(document.getElementById('stat-locked').value) || 0,
            likes: document.getElementById('stat-likes').value
        },
        plans: [
            {
                period: document.getElementById('plan-1-period').value,
                price: parseFloat(document.getElementById('plan-1-price').value) || 0,
                discount: document.getElementById('plan-1-discount').value
            },
            {
                period: document.getElementById('plan-2-period').value,
                price: parseFloat(document.getElementById('plan-2-price').value) || 0,
                discount: document.getElementById('plan-2-discount').value
            },
            {
                period: document.getElementById('plan-3-period').value,
                price: parseFloat(document.getElementById('plan-3-price').value) || 0,
                discount: document.getElementById('plan-3-discount').value
            }
        ],
        pix: {
            keyType: document.getElementById('pix-key-type').value,
            key: document.getElementById('pix-key').value,
            recipientName: document.getElementById('pix-name').value,
            city: document.getElementById('pix-city').value
        },
        social: {
            instagram: document.getElementById('social-instagram').value,
            twitter: document.getElementById('social-twitter').value,
            tiktok: document.getElementById('social-tiktok').value
        },
        content: {
            posts: parseInt(document.getElementById('content-posts').value) || 0,
            media: parseInt(document.getElementById('content-media').value) || 0
        }
    };

    try {
        localStorage.setItem('privacyData', JSON.stringify(data));
        const status = document.getElementById('save-status');
        status.textContent = '✓ Configurações salvas com sucesso!';
        status.style.color = '#4CAF50';

        // Flash save button
        const btn = document.getElementById('btn-save');
        btn.style.background = 'linear-gradient(90deg, #4CAF50, #66BB6A)';
        setTimeout(() => {
            btn.style.background = '';
            status.textContent = '';
        }, 2500);
    } catch (e) {
        const status = document.getElementById('save-status');
        if (e.name === 'QuotaExceededError') {
            status.textContent = '⚠ Imagens muito grandes. Tente imagens menores.';
        } else {
            status.textContent = '✗ Erro ao salvar configurações';
        }
        status.style.color = '#d32f2f';
    }
}
