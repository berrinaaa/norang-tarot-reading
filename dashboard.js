document.addEventListener("DOMContentLoaded", () => {
    // === 1. INISIALISASI AUDIO (Tanpa perlu file MP3) ===
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function unlockAudio() {
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    }

    // Suara lembut untuk tombol "Show More / Show Less"
    function playSoftClick() {
        unlockAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(320, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    }

    // Suara lebih dalam & elegan untuk tombol utama (Regulasi & Price List)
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

    // Suara "ting" kecil untuk ikon media sosial & testimonial
    function playIconClick() {
        unlockAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(680, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
    }

    // === 2. LOGIKA SHOW MORE + SUARA ===
    const toggleBtn = document.getElementById("toggleBtn");
    const moreText = document.getElementById("moreText");

    if (toggleBtn && moreText) {
        toggleBtn.addEventListener("click", () => {
            playSoftClick();
            const isHidden = moreText.classList.contains("hidden");

            if (isHidden) {
                moreText.classList.remove("hidden");
                toggleBtn.textContent = "Show Less";
            } else {
                moreText.classList.add("hidden");
                toggleBtn.textContent = "Show More";
            }
        });
    }

    // === 3. SUARA UNTUK TOMBOL REGULASI & PRICE LIST ===
    const navButtons = document.querySelectorAll(".gothic-btn");
    navButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const href = btn.getAttribute("href");
            if (!href || href === "#") return;

            e.preventDefault(); // Tahan sebentar agar suara selesai berbunyi
            playNavClick();

            setTimeout(() => {
                window.location.href = href;
            }, 180);
        });
    });

    // === 4. SUARA UNTUK IKON BULAT MEDSOS & LINK TESTIMONIAL ===
    const iconLinks = document.querySelectorAll(".circle-btn, .testimonial-link");
    iconLinks.forEach((link) => {
        link.addEventListener("click", () => {
            playIconClick();
        });
    });
});