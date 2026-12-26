// === DATA PRICE LIST PER KATEGORI (Silakan edit harga & deskripsi sesuka hati) ===
const priceData = {
    love: {
        title: "Love",
        subtitle: "Pembacaan energi asmara, hubungan, dan koneksi hati",
        items: [
            { name: "1 Question Yes/No", price: "Rp15.000", desc: "Jawaban singkat beserta pesan inti kartu." },
            { name: "Deep Love Reading", price: "Rp45.000", desc: "Membaca perasaan, arah hubungan, dan hambatan saat ini." },
            { name: "Future Partner / Jodoh", price: "Rp65.000", desc: "Gambaran energi, karakter, dan waktu pertemuan." }
        ]
    },
    career: {
        title: "Karier",
        subtitle: "Arah pekerjaan, studi, peluang, dan langkah ke depan",
        items: [
            { name: "1 Question Yes/No", price: "Rp15.000", desc: "Jawaban cepat untuk pilihan karier atau studi." },
            { name: "Career Path Reading", price: "Rp50.000", desc: "Potensi bidang, tantangan, dan saran pengembangan." },
            { name: "Decision Spread", price: "Rp60.000", desc: "Membandingkan 2 pilihan pekerjaan atau proyek." }
        ]
    },
    spiritual: {
        title: "Spiritual",
        subtitle: "Pesan semesta, refleksi diri, dan keseimbangan batin",
        items: [
            { name: "Daily Message", price: "Rp20.000", desc: "Pesan singkat yang perlu kamu dengar saat ini." },
            { name: "Shadow Work Reading", price: "Rp55.000", desc: "Memahami emosi terpendam dan pola yang menghambat." },
            { name: "Spiritual Guidance", price: "Rp75.000", desc: "Pembacaan mendalam untuk arah hidup & penyembuhan." }
        ]
    },
    general: {
        title: "General",
        subtitle: "Gambaran umum kehidupan, energi bulan ini, atau pertanyaan bebas",
        items: [
            { name: "Quick Check (3 Kartu)", price: "Rp25.000", desc: "Situasi saat ini, tantangan, dan saran singkat." },
            { name: "Monthly Forecast", price: "Rp55.000", desc: "Prediksi energi umum untuk 1 bulan ke depan." },
            { name: "Open Session (15 Menit)", price: "Rp80.000", desc: "Tanya bebas seputar apa pun melalui chat." }
        ]
    }
};

// === EFEK SUARA (Web Audio API - tanpa perlu file MP3) ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function unlockAudio() {
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

function playScrollSound() {
    unlockAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(190, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(95, audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.13);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.13);
}

function playFlipSound() {
    unlockAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(240, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(520, audioCtx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.22);
}

function playBlingZoomSound() {
    unlockAudio();
    const notes = [880, 1174.66, 1567.98];
    notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const start = audioCtx.currentTime + i * 0.08;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.45);
    });
}

function playNavClick() {
    unlockAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(780, audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.22);
}

// Suara khusus saat memilih salah satu paket harga (denting kristal lembut)
function playSelectSound() {
    unlockAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(990, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.18);
}

// === LOGIKA CAROUSEL 3D MELINGKAR ===
const ring = document.getElementById("carouselRing");
const slots = document.querySelectorAll(".tarot-slot");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const detailScene = document.getElementById("detailScene");
const closeDetailBtn = document.getElementById("closeDetailBtn");
const detailTitle = document.getElementById("detailTitle");
const detailSubtitle = document.getElementById("detailSubtitle");
const priceContainer = document.getElementById("priceContainer");

let activeIndex = 0;
let currentAngle = 0;
let isAnimating = false;

// Variabel untuk menyimpan paket yang sedang dipilih
let selectedCategoryTitle = "";
let selectedPackageName = "";
let selectedPackagePrice = "";

function updateCarousel() {
    ring.style.transform = `rotateY(${currentAngle}deg)`;
    slots.forEach((slot, idx) => {
        if (idx === activeIndex) {
            slot.classList.add("is-active");
            slot.classList.remove("is-back");
        } else {
            slot.classList.remove("is-active");
            slot.classList.add("is-back");
        }
    });
}

// === SUARA UNTUK LINK TESTIMONIAL ===
const testimonialLink = document.querySelector(".testimonial-link");
if (testimonialLink) {
    testimonialLink.addEventListener("click", () => {
        playNavClick();
    });
}

function rotateCarousel(direction) {
    if (isAnimating) return;
    playScrollSound();
    currentAngle += direction * -90;
    activeIndex = (activeIndex + direction + 4) % 4;
    updateCarousel();
}

prevBtn.addEventListener("click", () => rotateCarousel(-1));
nextBtn.addEventListener("click", () => rotateCarousel(1));

// Dukungan geser (swipe) di HP
let startX = 0;
const stage = document.querySelector(".carousel-stage");
stage.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
}, { passive: true });

stage.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > 40) {
        rotateCarousel(diff > 0 ? 1 : -1);
    }
});

// Klik kartu
slots.forEach((slot) => {
    slot.addEventListener("click", () => {
        if (isAnimating) return;
        const idx = parseInt(slot.dataset.index, 10);
        const category = slot.dataset.category;

        if (idx !== activeIndex) {
            const diff = idx - activeIndex;
            const shortest = diff > 2 ? diff - 4 : diff < -2 ? diff + 4 : diff;
            rotateCarousel(shortest);
            return;
        }

        isAnimating = true;
        playFlipSound();
        slot.classList.add("flipping");

        setTimeout(() => {
            playBlingZoomSound();
            openDetailScene(category);
        }, 420);

        setTimeout(() => {
            slot.classList.remove("flipping");
            isAnimating = false;
        }, 1000);
    });
});

// === BUKA SCENE 2 (Hanya 1 fungsi yang bersih) ===
function openDetailScene(category) {
    const data = priceData[category];
    if (!data) return;

    selectedCategoryTitle = data.title;
    selectedPackageName = data.items[0].name;
    selectedPackagePrice = data.items[0].price;

    detailTitle.textContent = data.title;
    detailSubtitle.textContent = "Pilih paket yang kamu inginkan, lalu tekan Book Now";

    priceContainer.innerHTML = data.items
        .map((item, idx) => `
            <div class="price-item ${idx === 0 ? "selected" : ""}" data-name="${item.name}" data-price="${item.price}">
                <div class="price-item-header">
                    <span class="price-name">${item.name}</span>
                    <span class="price-value">${item.price}</span>
                </div>
                <p class="price-desc">${item.desc}</p>
            </div>
        `)
        .join("");

    const priceItems = priceContainer.querySelectorAll(".price-item");
    priceItems.forEach((el) => {
        el.addEventListener("click", () => {
            playSelectSound();
            priceItems.forEach((p) => p.classList.remove("selected"));
            el.classList.add("selected");
            selectedPackageName = el.dataset.name;
            selectedPackagePrice = el.dataset.price;
        });
    });

    detailScene.classList.add("open");
}

closeDetailBtn.addEventListener("click", () => {
    playScrollSound();
    detailScene.classList.remove("open");
});

// === SUARA TOMBOL KEMBALI KE DASHBOARD ===
const backNav = document.querySelector(".back-nav");
if (backNav) {
    backNav.addEventListener("click", (e) => {
        const href = backNav.getAttribute("href");
        if (!href || href === "#") return;

        e.preventDefault();
        playNavClick();

        setTimeout(() => {
            window.location.href = href;
        }, 180);
    });
}

// === LOGIKA POPUP BOOK NOW + FORMAT PESAN OTOMATIS ===
const bookNowBtn = document.getElementById("bookNowBtn");
const bookModal = document.getElementById("bookModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const selectedPreview = document.getElementById("selectedPreview");
const linkWA = document.getElementById("linkWA");
const linkTG = document.getElementById("linkTG");
const linkTT = document.getElementById("linkTT");
const linkTW = document.getElementById("linkTW");

// Ganti nomor WA & username kamu di sini
const WA_NUMBER = "6281234567890";
const TG_USERNAME = "usernamekamu";

function getFormattedMessage() {
    return `Hai, aku ingin reading ${selectedPackageName} (${selectedCategoryTitle}) dengan harga ${selectedPackagePrice}`;
}

if (bookNowBtn && bookModal && closeModalBtn) {
    bookNowBtn.addEventListener("click", () => {
        playNavClick();
        const message = getFormattedMessage();
        const encodedMessage = encodeURIComponent(message);

        if (selectedPreview) {
            selectedPreview.textContent = `"${message}"`;
        }
        if (linkWA) {
            linkWA.href = `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;
        }
        if (linkTG) {
            linkTG.href = `https://t.me/${TG_USERNAME}?text=${encodedMessage}`;
        }

        bookModal.classList.add("open");
    });

    [linkTT, linkTW].forEach((btn) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
            playNavClick();
            const message = getFormattedMessage();
            if (navigator.clipboard) {
                navigator.clipboard.writeText(message).catch(() => {});
            }
            alert("Format pesan sudah disalin! Tinggal paste di chat ya.");
        });
    });

    [linkWA, linkTG].forEach((btn) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
            playNavClick();
        });
    });

    closeModalBtn.addEventListener("click", () => {
        playScrollSound();
        bookModal.classList.remove("open");
    });

    bookModal.addEventListener("click", (e) => {
        if (e.target === bookModal) {
            playScrollSound();
            bookModal.classList.remove("open");
        }
    });
}

// Inisialisasi awal
updateCarousel();