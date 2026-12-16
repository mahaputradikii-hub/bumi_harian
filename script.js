// Jika GSAP (CDN) gagal dimuat, situs tetap jalan tanpa animasi
if (typeof window.gsap === 'undefined') {
    const done = (o) => { if (o && typeof o.onComplete === 'function') o.onComplete(); return { to() { return this; } }; };
    window.gsap = { to: (t, o) => done(o), fromTo: () => ({}), set: () => ({}), timeline: () => ({ to() { return this; } }) };
}

const PHOTO_ALBUM = [
    {
        src: 'bumiharian-bonfire.jpg',
        tag: '01 • WARM NIGHT ATMOSPHERE',
        title: 'Api Unggun & Malam Hangat',
        desc: 'Turn cold nights into a warm atmosphere — spot api unggun privat di halaman Villa Bumi Harian.'
    },
    {
        src: 'bumiharian-parking-cafe.jpg',
        tag: '02 • PARKING & CAFE ACCESS',
        title: 'Parkiran Lega & Free Access Cafe Area',
        desc: 'Area parkir luas untuk mobil & motor rombongan serta akses gratis ke area kafe nyaman.'
    },
    {
        src: 'bumiharian-main-house.jpg',
        tag: '03 • MAIN HOUSE & ROOMS',
        title: '4 Kamar Tidur & 3 Kamar Mandi',
        desc: 'Main House dengan 6 Queen-sized beds, 4 Single beds, serta 3 kamar mandi lengkap dengan water heater.'
    },
    {
        src: 'bumiharian-facilities.jpg',
        tag: '04 • ENTERTAINMENT & OUTDOOR',
        title: 'Wi-Fi, Netflix, Karaoke & Bonfire BBQ Grill',
        desc: 'Ruang berkumpul indoor berfasilitas hiburan lengkap hingga area perapian dan BBQ outdoor.'
    }
];

const VILLA_HIGHLIGHTS = [
    {
        id: 'rooms',
        tag: 'HIGHLIGHT 01 • KAPASITAS KELUARGA BESAR',
        title: '4 Kamar Tidur & 3 Kamar Mandi',
        url: 'bumiharian.villa/rooms',
        colors: { inner: '#14533e', mid: '#082b20', outer: '#020e0a' },
        desc: '<strong>Satu Halaman Luas untuk Ribuan Cerita.</strong><br>Ciptakan kenangan yang tak tergantikan di bawah langit malam bersama Bumi Harian.',
        badgeKicker: 'CIBODAS • LEMBANG',
        badgeSub: 'WEEKDAY RP 2.000.000 • WEEKEND RP 2.500.000',
        screenHTML: `
            <div class="ui-hero-banner" style="background: linear-gradient(135deg, #065f46, #064e3b); border: 1px solid rgba(253,230,138,0.25);">
                <span class="ui-tag">PRIVATE VILLA • CIBODAS</span>
                <div class="ui-heading">Villa Bumi Harian</div>
                <div class="ui-sub">Muat sampai 20 orang. Cocok buat keluarga besar, arisan, &amp; rehat sejenak.</div>
            </div>
            <div class="ui-pills">
                <span class="ui-pill active">4 KAMAR</span>
                <span class="ui-pill">6 QUEEN</span>
                <span class="ui-pill">4 SINGLE</span>
            </div>
            <div class="ui-grid">
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-main-house.jpg'); color:#fde68a;">
                        <span>🛏️ MAIN HOUSE</span>
                        <span class="ui-status" style="background:#4ade80; color:#052e16;">20 PAX</span>
                    </div>
                    <div class="ui-item-title">4 Kamar Tidur</div>
                    <div class="ui-item-meta">6 Queen + 4 Single</div>
                </div>
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-bonfire.jpg'); color:#a7f3d0;">
                        <span>🔥 API UNGGUN</span>
                        <span class="ui-status" style="background:#fde68a; color:#052e16;">ALBUM</span>
                    </div>
                    <div class="ui-item-title">Lihat Album Foto</div>
                    <div class="ui-item-meta">Klik Layar untuk Galeri</div>
                </div>
            </div>
            <div class="ui-wa-btn">Buka Album Foto Villa (4) →</div>
        `
    },
    {
        id: 'entertainment',
        tag: 'HIGHLIGHT 02 • HIBURAN & RUANG KUMPUL',
        title: 'Ruang Tamu Luas, Karaoke & Netflix',
        url: 'bumiharian.villa/lounge',
        colors: { inner: '#78350f', mid: '#3b1806', outer: '#120702' },
        desc: 'Kumpul keluarga maupun acara arisan makin hangat tanpa mati gaya. Tersedia <strong>Ruang Tamu Luas</strong> buat ngobrol santai, fasilitas <strong>Karaoke</strong>, <strong>Netflix</strong>, dan <strong>Wi-Fi</strong> kencang.',
        badgeKicker: 'INDOOR COMFORT • FULL ENTERTAINMENT',
        badgeSub: 'KARAOKE • NETFLIX • WI-FI • RUANG TAMU LUAS',
        screenHTML: `
            <div class="ui-hero-banner" style="background: linear-gradient(135deg, #92400e, #78350f); border: 1px solid rgba(253,230,138,0.28);">
                <span class="ui-tag">GATHERING &amp; QUALITY TIME</span>
                <div class="ui-heading">Ruang Kumpul &amp; Hiburan</div>
                <div class="ui-sub">Ruang tamu lega untuk ngobrol bareng sampai malam ditemani udara Cibodas.</div>
            </div>
            <div class="ui-pills">
                <span class="ui-pill active">KARAOKE</span>
                <span class="ui-pill">NETFLIX</span>
                <span class="ui-pill">WI-FI</span>
            </div>
            <div class="ui-grid">
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-facilities.jpg'); color:#fde68a;">
                        <span>🎤 KARAOKE</span>
                        <span class="ui-status" style="background:#fde68a; color:#451a03;">READY</span>
                    </div>
                    <div class="ui-item-title">Karaoke &amp; Netflix</div>
                    <div class="ui-item-meta">Nonton &amp; Nyanyi Bareng</div>
                </div>
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-parking-cafe.jpg'); color:#fed7aa;">
                        <span>☕ CAFE AREA</span>
                        <span class="ui-status" style="background:#4ade80; color:#052e16;">FREE</span>
                    </div>
                    <div class="ui-item-title">Free Access Cafe</div>
                    <div class="ui-item-meta">Nyaman untuk 20 Orang</div>
                </div>
            </div>
            <div class="ui-wa-btn">Buka Album Foto Villa (4) →</div>
        `
    },
    {
        id: 'outdoor',
        tag: 'HIGHLIGHT 03 • HALAMAN BESAR & API UNGGUN',
        title: 'BBQ, Api Unggun, Mushola & Parkir Lega',
        url: 'bumiharian.villa/outdoor',
        colors: { inner: '#6b1d35', mid: '#330d19', outer: '#110308' },
        desc: '<strong>Satu Halaman Luas untuk Ribuan Cerita.</strong><br>Ciptakan kenangan yang tak tergantikan di bawah langit malam bersama Bumi Harian.',
        badgeKicker: 'OUTDOOR & SPIRITUAL COMFORT',
        badgeSub: 'HALAMAN BESAR • BBQ • API UNGGUN • MUSHOLA',
        screenHTML: `
            <div class="ui-hero-banner" style="background: linear-gradient(135deg, #881337, #6b1d35); border: 1px solid rgba(254,205,211,0.28);">
                <span class="ui-tag">CIBODAS NIGHT VIBES</span>
                <div class="ui-heading">Halaman, BBQ &amp; Api Unggun</div>
                <div class="ui-sub">Area outdoor luas untuk bakar-bakaran dan menghangatkan suasana malam.</div>
            </div>
            <div class="ui-pills">
                <span class="ui-pill active">BBQ &amp; API UNGGUN</span>
                <span class="ui-pill">MUSHOLA</span>
                <span class="ui-pill">PARKIR</span>
            </div>
            <div class="ui-grid">
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-bonfire.jpg'); color:#fecdd3;">
                        <span>🪵 BBQ SPOT</span>
                        <span class="ui-status" style="background:#fde68a; color:#4c0519;">LUAS</span>
                    </div>
                    <div class="ui-item-title">BBQ &amp; Api Unggun</div>
                    <div class="ui-item-meta">Halaman Besar Privat</div>
                </div>
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-parking-cafe.jpg'); color:#fbcfe8;">
                        <span>🚗 PARKIR</span>
                        <span class="ui-status" style="background:#4ade80; color:#052e16;">LEGA</span>
                    </div>
                    <div class="ui-item-title">Mushola &amp; Parkir</div>
                    <div class="ui-item-meta">Ibadah &amp; Parkir Nyaman</div>
                </div>
            </div>
            <div class="ui-wa-btn">Buka Album Foto Villa (4) →</div>
        `
    },
    {
        id: 'kitchen',
        tag: 'HIGHLIGHT 04 • DAPUR KOMPLIT SIAP PAKAI',
        title: 'Dapur Lengkap, Rice Cooker & Kulkas',
        url: 'bumiharian.villa/kitchen',
        colors: { inner: '#1e3a5f', mid: '#0c1d33', outer: '#030811' },
        desc: 'Hemat dan praktis masak bareng keluarga. Tersedia <strong>Dapur Komplit</strong> berisi <strong>Rice Cooker, Kompor, Peralatan Masak</strong> lengkap, dan <strong>Kulkas</strong> untuk menyimpan bahan makanan &amp; minuman.',
        badgeKicker: 'SELF-CATERING READY',
        badgeSub: 'RICE COOKER • KOMPOR • ALAT MASAK • KULKAS',
        screenHTML: `
            <div class="ui-hero-banner" style="background: linear-gradient(135deg, #1e40af, #1e3a8a); border: 1px solid rgba(191,219,254,0.28);">
                <span class="ui-tag">COMPLETE KITCHEN SET</span>
                <div class="ui-heading">Dapur Komplit &amp; Kulkas</div>
                <div class="ui-sub">Siapkan hidangan hangat untuk seluruh anggota keluarga tanpa repot.</div>
            </div>
            <div class="ui-pills">
                <span class="ui-pill active">KOMPOR</span>
                <span class="ui-pill">RICE COOKER</span>
                <span class="ui-pill">KULKAS</span>
            </div>
            <div class="ui-grid">
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-main-house.jpg'); color:#bfdbfe;">
                        <span>👩‍🍳 DAPUR</span>
                        <span class="ui-status" style="background:#4ade80; color:#052e16;">KOMPLIT</span>
                    </div>
                    <div class="ui-item-title">Alat Masak Lengkap</div>
                    <div class="ui-item-meta">Kompor &amp; Rice Cooker</div>
                </div>
                <div class="ui-item-card">
                    <div class="ui-item-thumb ui-photo-card" style="background-image:url('bumiharian-facilities.jpg'); color:#dbeafe;">
                        <span>❄️ KULKAS</span>
                        <span class="ui-status" style="background:#fde68a; color:#172554;">DINGIN</span>
                    </div>
                    <div class="ui-item-title">Kulkas Penyimpanan</div>
                    <div class="ui-item-meta">Stok Bahan BBQ &amp; Minum</div>
                </div>
            </div>
            <div class="ui-wa-btn">Buka Album Foto Villa (4) →</div>
        `
    }
];

const ALL_FACILITIES = [
    { emoji: '🛏️', title: '4 Kamar Tidur', desc: 'Terdiri dari 6 kasur Queen size & 4 kasur Single size yang nyaman.' },
    { emoji: '👨‍👩‍👧‍👦', title: 'Muat Sampai 20 Orang', desc: 'Kapasitas lega untuk keluarga besar, reuni kecil, atau acara arisan.' },
    { emoji: '🛁', title: '3 Kamar Mandi + Water Heater', desc: 'Air hangat tersedia untuk kenyamanan mandi di udara dingin Cibodas.' },
    { emoji: '🛋️', title: 'Ruang Tamu Luas', desc: 'Area berkumpul lega buat ngobrol santai dan quality time bareng.' },
    { emoji: '🎤', title: 'Karaoke Set', desc: 'Hiburan seru nyanyi bareng keluarga dan sahabat di dalam villa.' },
    { emoji: '📺', title: 'Netflix', desc: 'Nonton film dan serial favorit bareng di ruang keluarga.' },
    { emoji: '🛜', title: 'Wi-Fi', desc: 'Koneksi internet stabil untuk tetap terhubung dan update momen liburan.' },
    { emoji: '👩‍🍳', title: 'Dapur Komplit', desc: 'Dilengkapi rice cooker, kompor, serta peralatan masak dan makan lengkap.' },
    { emoji: '❄️', title: 'Kulkas', desc: 'Menjaga bahan masakan, daging BBQ, dan minuman tetap segar.' },
    { emoji: '🌿', title: 'Halaman Besar', desc: 'Area hijau terbuka yang asri untuk aktivitas santai anak-anak & dewasa.' },
    { emoji: '🪵', title: 'Tempat BBQ & Api Unggun', desc: 'Spot khusus malam keakraban bakar-bakaran dan api unggun.' },
    { emoji: '🛐', title: 'Mushola', desc: 'Ruang ibadah khusus yang bersih dan tenang di dalam area villa.' },
    { emoji: '🚗', title: 'Parkiran Lega', desc: 'Area parkir luas dan aman untuk rombongan yang membawa beberapa mobil.' }
];

let currentIndex = 0;
let carouselOffset = 0;
let isSwitching = false;
let switchSpin = 0;
let currentLightboxIndex = 0;

const device3D = document.getElementById('device-3d');
const screenUrl = document.getElementById('screen-url');
const screenContent = document.getElementById('screen-content');
const activeTag = document.getElementById('active-tag');
const heroDesc = document.getElementById('hero-desc');
const badgeKicker = document.getElementById('badge-kicker');
const badgeSub = document.getElementById('badge-sub');
const carouselIndicator = document.getElementById('carousel-indicator');

const allBerries = document.querySelectorAll('.berry');
const cards = document.querySelectorAll('.card');

function renderProjectContent(index) {
    const p = VILLA_HIGHLIGHTS[index];
    activeTag.textContent = p.tag;
    heroDesc.innerHTML = p.desc;
    badgeKicker.textContent = p.badgeKicker;
    badgeSub.textContent = p.badgeSub;
    screenUrl.textContent = p.url;
    screenContent.innerHTML = p.screenHTML;
    carouselIndicator.textContent = `0${index + 1} / 0${VILLA_HIGHLIGHTS.length}`;
}

renderProjectContent(0);

function updateVisibleCards() {
    cards.forEach((card, idx) => {
        card.classList.toggle('active', idx === currentIndex);
        if (idx >= carouselOffset && idx < carouselOffset + 2) {
            card.classList.remove('hidden-card');
        } else {
            card.classList.add('hidden-card');
        }
    });
}

function stepCarousel(dir) {
    const nextIndex = (currentIndex + dir + VILLA_HIGHLIGHTS.length) % VILLA_HIGHLIGHTS.length;
    if (nextIndex < carouselOffset) {
        carouselOffset = nextIndex;
    } else if (nextIndex >= carouselOffset + 2) {
        carouselOffset = nextIndex - 1;
    }
    selectProject(nextIndex);
}

function selectProject(index) {
    if (isSwitching || index === currentIndex) {
        updateVisibleCards();
        return;
    }
    isSwitching = true;
    currentIndex = index;
    updateVisibleCards();

    const p = VILLA_HIGHLIGHTS[index];
    const body = document.body;
    const heroCenter = document.querySelector('.hero-center');

    // 1. Radial Gradient Background Smooth Transition (GSAP)
    gsap.to(body, {
        '--bg-inner': p.colors.inner,
        '--bg-mid': p.colors.mid,
        '--bg-outer': p.colors.outer,
        duration: 1.3,
        ease: 'power2.inOut'
    });

    // 2. Center 3D Device 360 Spin + Blur Transition
    const spinObj = { val: 0, blur: 0 };
    gsap.to(spinObj, {
        val: 180,
        blur: 10,
        duration: 0.45,
        ease: 'power2.in',
        onUpdate: () => {
            switchSpin = spinObj.val;
            device3D.style.filter = `blur(${spinObj.blur}px)`;
        },
        onComplete: () => {
            renderProjectContent(index);
            gsap.to(spinObj, {
                val: 360,
                blur: 0,
                duration: 0.9,
                ease: 'back.out(1.1)',
                onUpdate: () => {
                    switchSpin = spinObj.val;
                    device3D.style.filter = `blur(${spinObj.blur}px)`;
                },
                onComplete: () => {
                    switchSpin = 0;
                    device3D.style.filter = 'none';
                }
            });
        }
    });

    // 3. Floating Badges Hide-to-Center & Dynamic Reveal
    if (!allBerries.length) { setTimeout(() => { isSwitching = false; }, 1400); }
    let completedBerries = 0;
    allBerries.forEach((berry) => {
        const bW = berry.offsetWidth / 2;
        const bH = berry.offsetHeight / 2;
        const centerX = (window.innerWidth / 2 - berry.offsetLeft - bW);
        const centerY = (window.innerHeight / 2 - berry.offsetTop - bH);

        const startAngle = parseFloat(berry.dataset.angle) || 0;
        const currentBaseX = parseFloat(berry.dataset.baseX) || 0;
        const currentBaseY = parseFloat(berry.dataset.baseY) || 0;

        const nextBaseX = (Math.random() - 0.5) * 140;
        const nextBaseY = (Math.random() - 0.5) * 140;

        gsap.set(berry, {
            rotation: startAngle,
            x: currentBaseX,
            y: currentBaseY
        });

        const berryTl = gsap.timeline();
        berryTl.to(berry, {
            x: centerX,
            y: centerY,
            rotation: startAngle + 45,
            scale: 0.1,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.in',
            onComplete: () => {
                heroCenter.style.zIndex = 50;
            }
        })
        .to(berry, { duration: 0.18 })
        .to(berry, {
            onStart: () => {
                heroCenter.style.zIndex = 1;
            },
            x: nextBaseX,
            y: nextBaseY,
            rotation: startAngle + 90,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.4)',
            onComplete: () => {
                berry.dataset.angle = startAngle + 90;
                berry.dataset.baseX = nextBaseX;
                berry.dataset.baseY = nextBaseY;
                berry.dataset.rx = 0;
                berry.dataset.ry = 0;

                completedBerries++;
                if (completedBerries === allBerries.length) {
                    isSwitching = false;
                }
            }
        });
    });
}

// Initialize floating badge states
allBerries.forEach(b => {
    b.dataset.rx = 0;
    b.dataset.ry = 0;
    b.dataset.angle = (Math.random() - 0.5) * 30;
    b.dataset.baseX = 0;
    b.dataset.baseY = 0;
});

let mouse = { x: 0, y: 0, px: -9999, py: -9999 };
let currentMouse = { x: 0, y: 0 };

window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) - 0.5;
    mouse.y = (e.clientY / window.innerHeight) - 0.5;
    mouse.px = e.clientX;
    mouse.py = e.clientY;
});

function animate() {
    const time = Date.now() * 0.001;
    currentMouse.x += (mouse.x - currentMouse.x) * 0.06;
    currentMouse.y += (mouse.y - currentMouse.y) * 0.06;

    // 3D Device Mouse Tilt + Switch Spin
    const rotY = -12 + (currentMouse.x * 28) + switchSpin;
    const rotX = 6 + (currentMouse.y * -20);
    const rotZ = window.innerWidth <= 1100 ? 6 : 18;
    if (device3D) device3D.style.transform = `rotateZ(${rotZ}deg) rotateY(${rotY}deg) rotateX(${rotX}deg)`;

    requestAnimationFrame(animate);
}

animate();

// Ambient Floating Particles
const bubblesContainer = document.getElementById('bubbles-container');
function createBubble() {
    if (!bubblesContainer) return;
    const bubble = document.createElement('div');
    bubble.className = 'bubble-node';
    const size = Math.random() * 14 + 6 + 'px';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.bottom = '-30px';

    const duration = Math.random() * 6 + 5;
    bubble.style.animation = `floatUpImg ${duration}s linear forwards`;

    bubblesContainer.appendChild(bubble);
    setTimeout(() => bubble.remove(), duration * 1000);
}


// ===== Modal & Navigation System =====
const modalBackdrop = document.getElementById('modal-backdrop');
const modalBody = document.getElementById('modal-body');

function setNav(btn, modalType) {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    if (modalType) {
        openModal(modalType);
    } else {
        closeModal();
    }
}

function openModal(type, preselectedTier = null) {
    let html = '';

    if (type === 'gallery') {
        html = `
            <div class="modal-header">
                <div>
                    <span class="modal-kicker">ALBUM FOTO RESMI • @BUMIHARIAN</span>
                    <h3 class="modal-title">Galeri Villa Bumi Harian</h3>
                </div>
                <button class="close-modal" onclick="closeModal()">✕</button>
            </div>
            <div class="album-grid">
                ${PHOTO_ALBUM.map((item, idx) => `
                    <div class="album-card" onclick="openLightbox(${idx})">
                        <div class="album-thumb-wrap">
                            <img src="${item.src}" alt="${item.title}" loading="lazy">
                            <span class="album-badge">${item.tag}</span>
                            <span class="album-zoom-hint">Perbesar ↗</span>
                        </div>
                        <div class="album-meta">
                            <h4>${item.title}</h4>
                            <p>${item.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.85rem;">
                <button class="modal-cta outline-cta" onclick="openModal('facilities')">
                    Lihat Daftar Fasilitas
                </button>
                <button class="modal-cta" onclick="openModal('booking')">
                    Booking Tanggal via WA →
                </button>
            </div>
        `;
    } else if (type === 'facilities') {
        html = `
            <div class="modal-header">
                <div>
                    <span class="modal-kicker">LENGKAP &amp; PRIVAT • KAPASITAS 20 ORANG</span>
                    <h3 class="modal-title">Fasilitas Villa Bumi Harian</h3>
                </div>
                <button class="close-modal" onclick="closeModal()">✕</button>
            </div>
            <div class="facilities-grid">
                ${ALL_FACILITIES.map(f => `
                    <div class="facility-item">
                        <span class="facility-emoji">${f.emoji}</span>
                        <div class="facility-text">
                            <h4>${f.title}</h4>
                            <p>${f.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <button class="modal-cta" onclick="openModal('booking')">
                Cek Ketersediaan Tanggal via WhatsApp →
            </button>
        `;
    } else if (type === 'pricing') {
        html = `
            <div class="modal-header">
                <div>
                    <span class="modal-kicker">PRICELIST RESMI • VILLA BUMI HARIAN</span>
                    <h3 class="modal-title">Tarif Sewa Per Malam</h3>
                </div>
                <button class="close-modal" onclick="closeModal()">✕</button>
            </div>
            <div class="pricing-grid-2">
                <div class="price-card">
                    <span class="modal-kicker">01 • WEEKDAY</span>
                    <h4 style="font-size:1.1rem;">Senin – Kamis</h4>
                    <div class="price-amount">Rp 2.000.000</div>
                    <ul class="price-list">
                        <li>• Privat 1 Villa Penuh (Bukan Sharing)</li>
                        <li>• 4 Kamar Tidur (6 Queen + 4 Single)</li>
                        <li>• Kapasitas hingga 20 Orang</li>
                        <li>• Akses Semua Fasilitas (Karaoke, Netflix, Wi-Fi, Dapur, BBQ &amp; Api Unggun)</li>
                    </ul>
                    <button class="modal-cta outline-cta" style="padding:0.78rem;" onclick="openModal('booking', 'Weekday (Rp 2.000.000 / malam)')">
                        Booking Weekday →
                    </button>
                </div>
                <div class="price-card featured">
                    <span class="modal-kicker">02 • WEEKEND FAVORIT</span>
                    <h4 style="font-size:1.1rem;">Jumat – Minggu &amp; Libur</h4>
                    <div class="price-amount">Rp 2.500.000</div>
                    <ul class="price-list">
                        <li>• Privat 1 Villa Penuh (Bukan Sharing)</li>
                        <li>• 4 Kamar Tidur (6 Queen + 4 Single)</li>
                        <li>• Kapasitas hingga 20 Orang</li>
                        <li>• Bebas Bakar-Bakar di Area BBQ &amp; Api Unggun</li>
                        <li>• Parkiran Lega &amp; Mushola Dalam Villa</li>
                    </ul>
                    <button class="modal-cta" style="padding:0.78rem;" onclick="openModal('booking', 'Weekend (Rp 2.500.000 / malam)')">
                        Booking Weekend →
                    </button>
                </div>
            </div>
            <p style="font-family:var(--font-mono); font-size:0.74rem; color:var(--muted-color); text-align:center;">
                *Cocok buat keluarga besar, acara arisan, atau sekadar rehat dari hiruk pikuk kota Bandung.
            </p>
        `;
    } else if (type === 'location') {
        html = `
            <div class="modal-header">
                <div>
                    <span class="modal-kicker">CIBODAS • LEMBANG</span>
                    <h3 class="modal-title">Tentang Villa Bumi Harian</h3>
                </div>
                <button class="close-modal" onclick="closeModal()">✕</button>
            </div>
            <div class="steps-grid" style="margin-bottom:1.5rem;">
                <div class="step-box">
                    <span class="step-num">SUASANA CIBODAS</span>
                    <h4 style="margin:0.35rem 0;">Jauh dari Hiruk Pikuk Kota</h4>
                    <p style="font-size:0.85rem; color:var(--muted-color); line-height:1.55;">
                        Berlokasi di kawasan sejuk Cibodas, Lembang. Udara segar pegunungan dan suasana tenang bikin waktu istirahat terasa maksimal.
                    </p>
                </div>
                <div class="step-box">
                    <span class="step-num">IDEAL UNTUK ROMBONGAN</span>
                    <h4 style="margin:0.35rem 0;">Keluarga Besar &amp; Arisan</h4>
                    <p style="font-size:0.85rem; color:var(--muted-color); line-height:1.55;">
                        Dengan 4 kamar tidur (6 Queen + 4 Single), ruang tamu luas, halaman besar, serta kapasitas hingga 20 orang, semua rombongan berkumpul nyaman.
                    </p>
                </div>
                <div class="step-box">
                    <span class="step-num">ALAMAT</span>
                    <h4 style="margin:0.35rem 0;">Cibodas, Lembang</h4>
                    <p style="font-size:0.85rem; color:var(--muted-color); line-height:1.55;">
                        Cibodas, Kec. Lembang, Kabupaten Bandung Barat, Jawa Barat 40391.
                        <a href="https://share.google/YW7RAmAVHm1MyQDVL" target="_blank" rel="noopener" style="color:var(--accent-pink);">Buka di Google Maps ↗</a>
                    </p>
                </div>
                <div class="step-box">
                    <span class="step-num">EMAIL</span>
                    <h4 style="margin:0.35rem 0; word-break:break-all;">bumiharian@gmail.com</h4>
                    <p style="font-size:0.85rem; color:var(--muted-color); line-height:1.55;">
                        Untuk pertanyaan, kerja sama, atau kirim bukti pembayaran.
                        <a href="mailto:bumiharian@gmail.com" style="color:var(--accent-pink);">Kirim email ↗</a>
                    </p>
                </div>
                <div class="step-box">
                    <span class="step-num">INSTAGRAM RESMI</span>
                    <h4 style="margin:0.35rem 0;">@bumiharian</h4>
                    <p style="font-size:0.85rem; color:var(--muted-color); line-height:1.55;">
                        Lihat update foto sudut villa, suasana api unggun, dan promo terbaru langsung di Instagram <strong>@bumiharian</strong>.
                    </p>
                </div>
                <div class="step-box">
                    <span class="step-num">RESERVASI LANGSUNG</span>
                    <h4 style="margin:0.35rem 0;">WA: 0819 1016 0707</h4>
                    <p style="font-size:0.85rem; color:var(--muted-color); line-height:1.55;">
                        Hubungi admin WhatsApp resmi kami untuk cek tanggal kosong, share lokasi Maps, dan penguncian jadwal menginap.
                    </p>
                </div>
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:0.85rem;">
                <a class="modal-cta outline-cta" href="https://www.instagram.com/bumiharian?lqvp=N2QxdnVlOGU1bHNz" target="_blank" rel="noopener">
                    Follow IG @bumiharian ↗
                </a>
                <a class="modal-cta outline-cta" href="https://share.google/YW7RAmAVHm1MyQDVL" target="_blank" rel="noopener">
                    Lokasi Google Maps ↗
                </a>
                <button class="modal-cta" onclick="openModal('booking')">
                    Chat WA 0819 1016 0707 →
                </button>
            </div>
        `;
    } else if (type === 'bill') {
        html = latestCustomerBill ? renderCustomerBillHTML(latestCustomerBill) : renderBookingForm(null);
    } else {
        html = renderBookingForm(preselectedTier);
    }

    modalBody.innerHTML = html;
    modalBackdrop.classList.add('open');
    gsap.fromTo(modalBackdrop, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(modalBody, { y: 24, scale: 0.96 }, { y: 0, scale: 1, duration: 0.35, ease: 'back.out(1.2)' });
}

function closeModal() {
    gsap.to(modalBackdrop, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
            modalBackdrop.classList.remove('open');
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            const homeBtn = document.querySelector('.nav-item[data-nav="home"]');
            if (homeBtn) homeBtn.classList.add('active');
        }
    });
}

function closeModalOnBackdrop(e) {
    if (e.target === modalBackdrop) {
        closeModal();
    }
}

// ===== Lightbox Zoom Viewer =====
const lightboxBackdrop = document.getElementById('lightbox-backdrop');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTag = document.getElementById('lightbox-tag');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');

function openLightbox(idx) {
    currentLightboxIndex = (idx + PHOTO_ALBUM.length) % PHOTO_ALBUM.length;
    const item = PHOTO_ALBUM[currentLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTag.textContent = `${item.tag} (${currentLightboxIndex + 1} / ${PHOTO_ALBUM.length})`;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxBackdrop.classList.add('open');
}

function stepLightbox(dir) {
    openLightbox(currentLightboxIndex + dir);
}

function closeLightbox() {
    lightboxBackdrop.classList.remove('open');
}

function closeLightboxOnBackdrop(e) {
    if (e.target === lightboxBackdrop) {
        closeLightbox();
    }
}

document.addEventListener('keydown', (e) => {
    if (lightboxBackdrop.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') stepLightbox(1);
        if (e.key === 'ArrowLeft') stepLightbox(-1);
    } else if (modalBackdrop.classList.contains('open') && e.key === 'Escape') {
        closeModal();
    }
});

// ===== Customer Purchase Bill / Invoice Logic =====
let latestCustomerBill = null;

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function toLocalISO(d) {
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function getDefaultCheckInDate() {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return toLocalISO(d);
}

function calculateCheckOutDate(checkInStr, nights) {
    if (!checkInStr) return '-';
    const d = new Date(checkInStr + 'T00:00:00');
    if (isNaN(d.getTime())) return '-';
    d.setDate(d.getDate() + Math.max(1, Number(nights) || 1));
    return toLocalISO(d);
}

function formatDisplayDate(isoDate) {
    if (!isoDate || isoDate === '-') return '-';
    const d = new Date(isoDate + 'T00:00:00');
    if (isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString('id-ID', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

const TIER_RATES = { weekday: 2000000, weekend: 2500000 };
const BILL_STATUS = ['MENUNGGU DP', 'DP DITERIMA', 'LUNAS'];

function getSavedBookingDraft() {
    const b = latestCustomerBill;
    if (b) return { ...b, date: b.checkIn };
    return { name: '', phone: '', date: getDefaultCheckInDate(), nights: 1, tier: 'weekend', rate: TIER_RATES.weekend,
        guests: 10, extras: [], discount: 0, dpPercent: 50, status: BILL_STATUS[0], payInfo: '', notes: '' };
}

function renderBookingForm(preselectedTier) {
    const d = getSavedBookingDraft();
    let tier = d.tier;
    if (preselectedTier) {
        tier = /weekday/i.test(preselectedTier) ? 'weekday' : 'weekend';
        d.rate = TIER_RATES[tier];
    }
    const ex = (i) => d.extras[i] || { desc: '', amount: '' };
    const sel = (v, cur) => (v === cur ? 'selected' : '');
    return `
        <div class="modal-header">
            <div>
                <span class="modal-kicker">BOOKING &amp; INVOICE • WA 0819 1016 0707</span>
                <h3 class="modal-title">Booking &amp; Bill Villa Bumi Harian</h3>
            </div>
            <button class="close-modal" onclick="closeModal()">✕</button>
        </div>
        <form class="order-form" onsubmit="handleBookingAndBill(event)">
            <div class="form-row">
                <div class="form-group"><label>NAMA CUSTOMER</label>
                    <input type="text" id="wa-name" value="${escapeHtml(d.name)}" placeholder="Nama lengkap" required></div>
                <div class="form-group"><label>NO. WHATSAPP</label>
                    <input type="tel" id="wa-phone" value="${escapeHtml(d.phone)}" placeholder="0812xxxxxxxx" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>CHECK-IN</label>
                    <input type="date" id="wa-date" value="${escapeHtml(d.date)}" required></div>
                <div class="form-group"><label>DURASI (MALAM)</label>
                    <input type="number" id="wa-nights" min="1" max="30" value="${d.nights || 1}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>TIPE TARIF</label>
                    <select id="wa-tier" onchange="onTierChange(this)">
                        <option value="weekend" ${sel('weekend', tier)}>Weekend (2.500.000)</option>
                        <option value="weekday" ${sel('weekday', tier)}>Weekday (2.000.000)</option>
                        <option value="custom" ${sel('custom', tier)}>Custom (isi sendiri)</option>
                    </select></div>
                <div class="form-group"><label>HARGA PER MALAM (Rp) — BISA DIUBAH</label>
                    <input type="number" id="wa-rate" min="0" step="1000" inputmode="numeric" value="${d.rate}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>JUMLAH TAMU (MAKS. 20)</label>
                    <input type="number" id="wa-guests" min="1" max="20" value="${d.guests || 10}" required></div>
                <div class="form-group"><label>DISKON (Rp)</label>
                    <input type="number" id="wa-discount" min="0" step="1000" inputmode="numeric" value="${d.discount || 0}"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>BIAYA TAMBAHAN 1 (OPSIONAL)</label>
                    <input type="text" id="wa-ex1-desc" value="${escapeHtml(ex(0).desc)}" placeholder="Mis. Extra bed">
                    <input type="number" id="wa-ex1-amt" min="0" step="1000" inputmode="numeric" value="${ex(0).amount}" placeholder="Rp"></div>
                <div class="form-group"><label>BIAYA TAMBAHAN 2 (OPSIONAL)</label>
                    <input type="text" id="wa-ex2-desc" value="${escapeHtml(ex(1).desc)}" placeholder="Mis. Kayu bakar">
                    <input type="number" id="wa-ex2-amt" min="0" step="1000" inputmode="numeric" value="${ex(1).amount}" placeholder="Rp"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>DP (%)</label>
                    <input type="number" id="wa-dp" min="0" max="100" value="${d.dpPercent}"></div>
                <div class="form-group"><label>STATUS PEMBAYARAN</label>
                    <select id="wa-status">${BILL_STATUS.map(x => `<option ${sel(x, d.status)}>${x}</option>`).join('')}</select></div>
            </div>
            <div class="form-group"><label>INFO PEMBAYARAN / REKENING (OPSIONAL, TAMPIL DI BILL)</label>
                <textarea id="wa-pay" rows="2" placeholder="Mis. Transfer BCA 1234567890 a.n. ...">${escapeHtml(d.payInfo)}</textarea></div>
            <div class="form-group"><label>CATATAN (OPSIONAL)</label>
                <textarea id="wa-notes" rows="2" placeholder="Keperluan / catatan tambahan">${escapeHtml(d.notes)}</textarea></div>
            <div class="form-actions">
                <button type="submit" class="modal-cta">Buat Bill →</button>
                <button type="button" class="modal-cta outline-cta" onclick="directWhatsAppFromForm()">Langsung Chat WA ↗</button>
            </div>
        </form>`;
}

function onTierChange(selectEl) {
    const rate = document.getElementById('wa-rate');
    if (TIER_RATES[selectEl.value] && rate) rate.value = TIER_RATES[selectEl.value];
}

function readBillForm() {
    const v = (id) => (document.getElementById(id)?.value ?? '').toString().trim();
    const num = (id) => Math.max(0, Math.round(Number(v(id)) || 0));
    const extras = [1, 2].map(i => ({ desc: v(`wa-ex${i}-desc`), amount: num(`wa-ex${i}-amt`) }))
        .filter(x => x.amount > 0 || x.desc);
    return buildBillObject({
        name: v('wa-name'), phone: v('wa-phone'), checkIn: v('wa-date'), nights: v('wa-nights'),
        tier: v('wa-tier'), rate: num('wa-rate'), guests: v('wa-guests'), extras,
        discount: num('wa-discount'), dpPercent: v('wa-dp'), status: v('wa-status'),
        payInfo: v('wa-pay'), notes: v('wa-notes')
    });
}

function buildBillObject(o) {
    const nights = Math.max(1, parseInt(o.nights, 10) || 1);
    const guests = Math.min(20, Math.max(1, parseInt(o.guests, 10) || 1));
    const rate = Math.max(0, Number(o.rate) || 0);
    const extras = (o.extras || []).map(x => ({ desc: x.desc || 'Biaya tambahan', amount: Number(x.amount) || 0 }));
    const stay = rate * nights;
    const subtotal = stay + extras.reduce((t, x) => t + x.amount, 0);
    const discount = Math.min(subtotal, Math.max(0, Number(o.discount) || 0));
    const total = subtotal - discount;
    const dpPercent = Math.min(100, Math.max(0, parseFloat(o.dpPercent)));
    const dpPct = isNaN(dpPercent) ? 50 : dpPercent;
    const dpAmount = Math.round(total * dpPct / 100);
    const now = new Date();
    const checkIn = o.checkIn || getDefaultCheckInDate();
    return {
        invoiceNo: o.invoiceNo || `INV-BH-${toLocalISO(now).replace(/-/g, '')}-${String(Math.floor(100 + Math.random() * 900))}`,
        issuedAt: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
        name: o.name || 'Tamu Villa Bumi Harian', phone: o.phone || '-',
        checkIn, checkOut: calculateCheckOutDate(checkIn, nights), nights, guests,
        tier: o.tier || 'custom', rate, stay, extras, subtotal, discount, total,
        dpPercent: dpPct, dpAmount, remaining: total - dpAmount,
        status: o.status || BILL_STATUS[0], payInfo: o.payInfo || '', notes: o.notes || ''
    };
}

function renderCustomerBillHTML(b) {
    const e = escapeHtml;
    const rows = [
        `<tr><td><strong>Sewa Privat Villa Bumi Harian</strong><small>4 kamar tidur, 3 kamar mandi, kapasitas hingga 20 orang. Semua fasilitas termasuk.</small></td>
         <td class="c">${b.nights} malam</td><td class="r">${formatRupiah(b.rate)}</td><td class="r">${formatRupiah(b.stay)}</td></tr>`,
        ...b.extras.map(x => `<tr><td>${e(x.desc)}</td><td class="c">1</td><td class="r">${formatRupiah(x.amount)}</td><td class="r">${formatRupiah(x.amount)}</td></tr>`),
        ...(b.discount ? [`<tr><td>Diskon</td><td class="c">-</td><td class="r">-</td><td class="r">- ${formatRupiah(b.discount)}</td></tr>`] : [])
    ].join('');
    const paid = b.status === 'LUNAS';
    const dpLabel = b.status === 'MENUNGGU DP' ? `DP yang harus dibayar (${b.dpPercent}%)` : `DP (${b.dpPercent}%)`;
    return `
        <div class="modal-header no-print">
            <div><span class="modal-kicker">INVOICE SIAP CETAK / SIMPAN PDF</span>
                <h3 class="modal-title">Bill Pembelian Customer</h3></div>
            <button class="close-modal" onclick="closeModal()">✕</button>
        </div>
        <div class="inv" id="printable-bill">
            <div class="inv-head">
                <div class="inv-brand">
                    <svg viewBox="0 0 64 64" width="40" height="40" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30 32 10l24 20"/><path d="M16 28v24h32V28"/><path d="M26 52V38h12v14"/></svg>
                    <div><h4>Villa Bumi Harian</h4><p>Cibodas, Lembang • WA 0819 1016 0707 • IG @bumiharian</p></div>
                </div>
                <div class="inv-title"><span>INVOICE</span><strong>${e(b.invoiceNo)}</strong><small>${e(b.issuedAt)}</small></div>
            </div>
            <div class="inv-body">
                <div class="inv-status ${paid ? 'paid' : ''}">${e(b.status)}</div>
                <div class="inv-grid">
                    <div><span>Ditagihkan kepada</span><strong>${e(b.name)}</strong><em>WA: ${e(b.phone)}</em></div>
                    <div><span>Detail menginap</span>
                        <strong>${formatDisplayDate(b.checkIn)} → ${formatDisplayDate(b.checkOut)}</strong>
                        <em>${b.nights} malam • ${b.guests} tamu</em></div>
                </div>
                <table class="inv-table">
                    <thead><tr><th>Deskripsi</th><th class="c">Qty</th><th class="r">Harga</th><th class="r">Jumlah</th></tr></thead>
                    <tbody>${rows}</tbody>
                </table>
                <div class="inv-totals">
                    <div><span>Subtotal</span><span>${formatRupiah(b.subtotal)}</span></div>
                    ${b.discount ? `<div><span>Diskon</span><span>- ${formatRupiah(b.discount)}</span></div>` : ''}
                    <div class="grand"><span>TOTAL TAGIHAN</span><span>${formatRupiah(b.total)}</span></div>
                    ${paid ? '<div><span>Status</span><span><strong>LUNAS</strong></span></div>'
                        : `<div><span>${dpLabel}</span><span>${formatRupiah(b.dpAmount)}</span></div>
                           <div><span>Sisa pelunasan</span><span>${formatRupiah(b.remaining)}</span></div>`}
                </div>
                ${b.payInfo ? `<div class="inv-note"><span>Info pembayaran</span><p>${e(b.payInfo).replace(/\n/g, '<br>')}</p></div>` : ''}
                ${b.notes ? `<div class="inv-note"><span>Catatan</span><p>${e(b.notes).replace(/\n/g, '<br>')}</p></div>` : ''}
                <div class="inv-foot">Terima kasih telah memilih Villa Bumi Harian.<br>Cibodas, Kec. Lembang, Kab. Bandung Barat, Jawa Barat 40391 • bumiharian@gmail.com<br>Maps: https://share.google/YW7RAmAVHm1MyQDVL</div>
            </div>
        </div>
        <div class="bill-actions no-print">
            <button type="button" class="modal-cta" onclick="window.print()">Cetak / Simpan PDF</button>
            <button type="button" class="modal-cta outline-cta" onclick="sendCurrentBillToWhatsApp()">Kirim ke WA Admin</button>
            <button type="button" class="modal-cta outline-cta" id="copy-bill-btn" onclick="copyCurrentBillText()">Salin Rincian</button>
        </div>
        <p class="bill-tip no-print">Untuk PDF: tekan “Cetak / Simpan PDF”, lalu pilih <strong>Simpan sebagai PDF</strong> (Save as PDF) di dialog cetak.</p>
        <div class="no-print" style="text-align:center;">
            <button type="button" class="link-btn" onclick="openModal('booking')">✎ Ubah data / harga</button>
        </div>`;
}

function handleBookingAndBill(e) {
    e.preventDefault();
    latestCustomerBill = readBillForm();
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.querySelector('.nav-item[data-nav="bill"]')?.classList.add('active');
    modalBody.innerHTML = renderCustomerBillHTML(latestCustomerBill);
    modalBody.scrollTop = 0;
}

function formatBillPlainText(b) {
    const lines = [
        `*INVOICE — VILLA BUMI HARIAN (CIBODAS, LEMBANG)*`, `No: ${b.invoiceNo}`, `Tanggal: ${b.issuedAt}`, `----------------------------------`,
        `Nama: ${b.name}`, `WA: ${b.phone}`,
        `Check-in: ${formatDisplayDate(b.checkIn)}`, `Check-out: ${formatDisplayDate(b.checkOut)} (${b.nights} malam)`, `Tamu: ${b.guests} orang`,
        `Sewa villa: ${formatRupiah(b.rate)} x ${b.nights} malam = ${formatRupiah(b.stay)}`,
        ...b.extras.map(x => `${x.desc}: ${formatRupiah(x.amount)}`),
        ...(b.discount ? [`Diskon: - ${formatRupiah(b.discount)}`] : []),
        `*TOTAL: ${formatRupiah(b.total)}*`,
        ...(b.status === 'LUNAS' ? ['Status: LUNAS'] : [`DP ${b.dpPercent}%: ${formatRupiah(b.dpAmount)}`, `Sisa: ${formatRupiah(b.remaining)}`]),
        ...(b.notes ? [`Catatan: ${b.notes}`] : []), `----------------------------------`,
        `Lokasi: https://share.google/YW7RAmAVHm1MyQDVL`, `Mohon konfirmasi ketersediaan & nomor rekening pembayaran. Terima kasih!`
    ];
    return lines.join('\n');
}

function sendCurrentBillToWhatsApp() {
    if (!latestCustomerBill) return;
    window.open(`https://wa.me/6281910160707?text=${encodeURIComponent(formatBillPlainText(latestCustomerBill))}`, '_blank');
}

function copyCurrentBillText() {
    if (!latestCustomerBill) return;
    const btn = document.getElementById('copy-bill-btn');
    const ok = () => { if (btn) { btn.textContent = 'Tersalin ✓'; setTimeout(() => { btn.textContent = 'Salin Rincian'; }, 2000); } };
    const text = formatBillPlainText(latestCustomerBill);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(ok).catch(() => {});
}

function directWhatsAppFromForm() {
    const form = document.querySelector('.order-form');
    if (form && !form.reportValidity()) return;
    latestCustomerBill = readBillForm();
    sendCurrentBillToWhatsApp();
}

// Graceful fallback if opened via file:// without HTTP server
const modelViewerEl = document.getElementById('bumi-harian-3d-logo');
const fallbackEl = document.getElementById('logo-3d-fallback');
if (modelViewerEl && fallbackEl) {
    modelViewerEl.addEventListener('error', () => {
        modelViewerEl.style.display = 'none';
        fallbackEl.style.display = 'block';
    });
}


// Latar belakang 3D: sembunyikan bila model gagal dimuat (mis. dibuka via file://)
const bgModelEl = document.getElementById('bg-3d');
if (bgModelEl) {
    // Layar sempit (HP): jauhkan kamera agar rumah tidak melebihi lebar layar
    const fitBgModel = () => {
        const w = window.innerWidth;
        bgModelEl.cameraOrbit = `-12deg 80deg ${w < 700 ? 30 : w < 1100 ? 21 : 15}m`;
    };
    fitBgModel();
    window.addEventListener('resize', fitBgModel);
    bgModelEl.addEventListener('error', () => {
        bgModelEl.style.display = 'none';
    });
}
