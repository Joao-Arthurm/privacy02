// ============================================
// Privacy Checkout Clone - JavaScript (Full Rewrite)
// ============================================

const DEFAULT_DATA = {
    profile: {
        name: 'Geovanna Santos',
        username: 'Gee_santos',
        bio: 'O lado que não vai para o Instagram😏 Você já me acompanha... agora vem me ver sem filtros 😈 🌸 Conteúdo sensual & explícito + exclusivo 🔥 Posts TODOS os dias 💬 Online no chat 🎥 Lives exclusivas toda semana 🎁 Conteúdo especial para assinantes fiéis ❤️ Sou muito grata por cada um de vocês!',
        avatarUrl: 'assets/avatar.png',
        bannerUrl: 'assets/banner.png'
    },
    stats: { photos: 534, videos: 85, locked: 30, likes: '2.4K' },
    plans: [
        { period: '1 mês', price: 50.00, discount: '' },
        { period: '3 meses', price: 142.50, discount: '5% off' },
        { period: '6 meses', price: 270.00, discount: '10% off' }
    ],
    pix: { keyType: 'email', key: '', recipientName: 'Geovanna Santos', city: 'SAO PAULO' },
    social: { instagram: '', twitter: '', tiktok: '' },
    content: { posts: 270, media: 619 }
};

let siteData = {};
let bioExpanded = false;
const BIO_MAX_LENGTH = 140;

document.addEventListener('DOMContentLoaded', () => {
    loadSiteData();
    populatePage();
    setupPromotionsToggle();
    setupTabs();
    setupMediaFilters();
    setupSubscriptionButtons();
    setupActionButtons();
    setupReadMore();
    setupPixModal();
});

// ============================================
// Data Loading
// ============================================
function loadSiteData() {
    const stored = localStorage.getItem('privacyData');
    if (stored) {
        try {
            siteData = JSON.parse(stored);
        } catch (e) {
            siteData = DEFAULT_DATA;
        }
    } else {
        siteData = DEFAULT_DATA;
    }
}

function populatePage() {
    const d = siteData;

    // Profile
    const name = d.profile?.name || DEFAULT_DATA.profile.name;
    const username = d.profile?.username || DEFAULT_DATA.profile.username;
    const bio = d.profile?.bio || DEFAULT_DATA.profile.bio;
    const avatarUrl = d.profile?.avatarUrl || DEFAULT_DATA.profile.avatarUrl;
    const bannerUrl = d.profile?.bannerUrl || DEFAULT_DATA.profile.bannerUrl;

    document.getElementById('profile-name').textContent = name;
    document.getElementById('profile-username').textContent = '@' + username;
    document.title = `Privacy | Checkout ${name}`;

    // Avatar
    document.getElementById('avatar-img').src = avatarUrl;
    document.getElementById('banner-img').src = bannerUrl;

    // Update post avatars & names
    document.querySelectorAll('.post-avatar-dynamic').forEach(img => { img.src = avatarUrl; });
    document.querySelectorAll('.post-name-text').forEach(el => { el.textContent = name; });
    document.querySelectorAll('.post-username-text').forEach(el => { el.textContent = '@' + username; });

    // Bio
    const bioEl = document.getElementById('bio-text');
    if (bio.length > BIO_MAX_LENGTH) {
        bioEl.textContent = bio.substring(0, BIO_MAX_LENGTH) + '...';
        document.getElementById('read-more').style.display = 'inline-block';
    } else {
        bioEl.textContent = bio;
        document.getElementById('read-more').style.display = 'none';
    }

    // Stats
    document.getElementById('stat-photos').textContent = d.stats?.photos ?? DEFAULT_DATA.stats.photos;
    document.getElementById('stat-videos').textContent = d.stats?.videos ?? DEFAULT_DATA.stats.videos;
    document.getElementById('stat-locked').textContent = d.stats?.locked ?? DEFAULT_DATA.stats.locked;
    document.getElementById('stat-likes').textContent = d.stats?.likes ?? DEFAULT_DATA.stats.likes;

    // Plans
    const plans = d.plans || DEFAULT_DATA.plans;
    updatePlanButton('sub-1', plans[0]);
    updatePlanButton('sub-2', plans[1]);
    updatePlanButton('sub-3', plans[2]);

    // Content tabs
    const posts = d.content?.posts ?? DEFAULT_DATA.content.posts;
    const media = d.content?.media ?? DEFAULT_DATA.content.media;
    document.getElementById('tab-posts-label').textContent = `${posts} Postagens`;
    document.getElementById('tab-media-label').textContent = `${media} Mídias`;

    // Social links
    const socials = d.social || DEFAULT_DATA.social;
    if (socials.instagram) document.getElementById('link-instagram').href = socials.instagram;
    if (socials.twitter) document.getElementById('link-twitter').href = socials.twitter;
    if (socials.tiktok) document.getElementById('link-tiktok').href = socials.tiktok;

    // Update locked stats in posts
    document.querySelectorAll('[id^="locked-photos"]').forEach(el => {
        el.textContent = d.stats?.photos ?? DEFAULT_DATA.stats.photos;
    });
    document.querySelectorAll('[id^="locked-videos"]').forEach(el => {
        el.textContent = d.stats?.videos ?? DEFAULT_DATA.stats.videos;
    });
    document.querySelectorAll('[id^="locked-likes"]').forEach(el => {
        el.textContent = d.stats?.likes ?? DEFAULT_DATA.stats.likes;
    });
}

function updatePlanButton(btnId, plan) {
    const btn = document.getElementById(btnId);
    if (!btn || !plan) return;

    const periodEl = btn.querySelector('.sub-period');
    const priceEl = btn.querySelector('.sub-price');

    if (plan.discount) {
        periodEl.innerHTML = `${plan.period} <span class="sub-discount">(${plan.discount} )</span>`;
    } else {
        periodEl.textContent = plan.period;
    }

    priceEl.textContent = `R$ ${plan.price.toFixed(2).replace('.', ',')}`;
}

// ============================================
// Promotions Toggle
// ============================================
function setupPromotionsToggle() {
    const section = document.getElementById('promotions-section');
    const header = document.getElementById('promotions-header');
    if (header && section) {
        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
    }
}

// ============================================
// Tabs
// ============================================
function setupTabs() {
    const tabPosts = document.getElementById('tab-posts');
    const tabMedia = document.getElementById('tab-media');
    const postsContent = document.getElementById('posts-content');
    const mediaContent = document.getElementById('media-content');

    tabPosts.addEventListener('click', () => {
        tabPosts.classList.add('tab-active');
        tabMedia.classList.remove('tab-active');
        postsContent.style.display = 'block';
        mediaContent.style.display = 'none';
    });

    tabMedia.addEventListener('click', () => {
        tabMedia.classList.add('tab-active');
        tabPosts.classList.remove('tab-active');
        postsContent.style.display = 'none';
        mediaContent.style.display = 'block';
    });
}

// ============================================
// Media Filters
// ============================================
function setupMediaFilters() {
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('filter-active'));
            btn.classList.add('filter-active');
        });
    });
}

// ============================================
// Subscription Buttons (open PIX modal)
// ============================================
function setupSubscriptionButtons() {
    document.querySelectorAll('.sub-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const planIndex = parseInt(btn.dataset.plan);
            openPixModal(planIndex);
        });
    });
}

// ============================================
// Action Buttons (like, save)
// ============================================
function setupActionButtons() {
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const label = this.getAttribute('aria-label');

            if (label === 'Curtir') {
                const path = this.querySelector('svg path');
                const isLiked = this.classList.toggle('liked');
                if (path) {
                    path.setAttribute('fill', isLiked ? '#FF4757' : 'none');
                    path.setAttribute('stroke', isLiked ? '#FF4757' : 'currentColor');
                }
                this.style.transform = 'scale(1.2)';
                setTimeout(() => { this.style.transform = ''; }, 200);
            }

            if (label === 'Salvar') {
                const path = this.querySelector('svg path');
                const isSaved = this.classList.toggle('saved');
                if (path) path.setAttribute('fill', isSaved ? '#333' : 'none');
                this.style.transform = 'scale(1.15)';
                setTimeout(() => { this.style.transform = ''; }, 200);
            }
        });
    });
}

// ============================================
// Read More
// ============================================
function setupReadMore() {
    const readMoreBtn = document.getElementById('read-more');
    const bioEl = document.getElementById('bio-text');
    const bio = siteData.profile?.bio || DEFAULT_DATA.profile.bio;

    readMoreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        bioExpanded = !bioExpanded;
        if (bioExpanded) {
            bioEl.textContent = bio;
            readMoreBtn.textContent = 'Ler menos';
        } else {
            bioEl.textContent = bio.substring(0, BIO_MAX_LENGTH) + '...';
            readMoreBtn.textContent = 'Ler mais';
        }
    });
}

// ============================================
// PIX Modal
// ============================================
function setupPixModal() {
    const modal = document.getElementById('pix-modal');
    const closeBtn = document.getElementById('pix-modal-close');
    const copyBtn = document.getElementById('pix-copy-btn');

    // Close modal
    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // Copy PIX code
    copyBtn.addEventListener('click', () => {
        const input = document.getElementById('pix-code-input');
        navigator.clipboard.writeText(input.value).then(() => {
            const label = document.getElementById('copy-label');
            label.textContent = 'Copiado!';
            copyBtn.style.background = 'linear-gradient(90deg, #4CAF50, #66BB6A)';
            setTimeout(() => {
                label.textContent = 'Copiar';
                copyBtn.style.background = '';
            }, 2000);
        }).catch(() => {
            // Fallback for older browsers
            input.select();
            document.execCommand('copy');
            const label = document.getElementById('copy-label');
            label.textContent = 'Copiado!';
            setTimeout(() => { label.textContent = 'Copiar'; }, 2000);
        });
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display !== 'none') {
            modal.style.display = 'none';
        }
    });
}

function openPixModal(planIndex) {
    const plans = siteData.plans || DEFAULT_DATA.plans;
    const plan = plans[planIndex] || plans[0];
    const pix = siteData.pix || DEFAULT_DATA.pix;

    if (!pix.key) {
        // Fallback key caso o usuário não tenha mexido no painel de admin
        pix.key = 'suporte@privacy.com.br';
    }

    const modal = document.getElementById('pix-modal');

    // Update plan info
    document.getElementById('pix-plan-info').textContent = `Plano ${plan.period}`;
    document.getElementById('pix-amount').textContent = `R$ ${plan.price.toFixed(2).replace('.', ',')}`;

    // Generate PIX payload
    const txId = PixGenerator.generateTxId();
    const payload = PixGenerator.generatePayload(
        pix.key,
        plan.price,
        pix.recipientName || 'PRIVACY',
        pix.city || 'SAO PAULO',
        txId
    );

    // Set PIX code in input
    document.getElementById('pix-code-input').value = payload;

    // Generate QR Code
    const qrWrapper = document.getElementById('pix-qr-wrapper');
    qrWrapper.innerHTML = '';

    if (typeof QRCode !== 'undefined') {
        new QRCode(qrWrapper, {
            text: payload,
            width: 220,
            height: 220,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    } else {
        // Fallback
        const canvas = document.createElement('canvas');
        canvas.width = 220;
        canvas.height = 220;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#f5f5f5';
        ctx.fillRect(0, 0, 220, 220);
        ctx.fillStyle = '#999';
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QR Code PIX', 110, 100);
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('Use o código abaixo', 110, 125);
        qrWrapper.appendChild(canvas);
    }

    // Reset copy button
    document.getElementById('copy-label').textContent = 'Copiar';
    document.getElementById('pix-copy-btn').style.background = '';

    // Show modal
    modal.style.display = 'flex';
}
