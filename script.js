document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. INISIALISASI AUDIO (Web Audio API)
    // ==========================================
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function unlockAudio() {
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    }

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

    // Efek suara khusus saat paket reading dibuka (chime lembut)
    function playSelectSound() {
        unlockAudio();
        const notes = [587.33, 880]; // D5 -> A5
        notes.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            const start = audioCtx.currentTime + i * 0.06;
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, start);
            gain.gain.setValueAtTime(0.07, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
            osc.connect(gain).connect(audioCtx.destination);
            osc.start(start);
            osc.stop(start + 0.22);
        });
    }

    // ==========================================
    // 2. NAVIGASI ANTAR HALAMAN (SPA)
    // ==========================================
    const pages = document.querySelectorAll(".page-view");
    const navSwitches = document.querySelectorAll(".nav-switch");

    function showPage(targetId) {
        pages.forEach((page) => {
            page.classList.toggle("active", page.id === targetId);
        });

        if (targetId === "page-dashboard") {
            document.body.classList.remove("lock-scroll");
        } else {
            document.body.classList.add("lock-scroll");
        }

        window.scrollTo({ top: 0, behavior: "instant" });
    }

    navSwitches.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            playNavClick();
            const targetId = link.dataset.target;
            setTimeout(() => {
                showPage(targetId);
            }, 150);
        });
    });

    // ==========================================
    // 3. DASHBOARD: SHOW MORE & SUARA IKON
    // ==========================================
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

    const iconLinks = document.querySelectorAll(".circle-btn, .testimonial-link");
    iconLinks.forEach((link) => {
        link.addEventListener("click", () => {
            playIconClick();
        });
    });

    // 3B. REGULASI: MUNCULKAN KOTAK 2 DI BAWAH KOTAK 1
    const regBox2 = document.getElementById("regBox2");
    const scrollBox1 = document.getElementById("scrollBox1");
    let box2Shown = false;

    if (scrollBox1 && regBox2) {
        scrollBox1.addEventListener("scroll", () => {
            if (box2Shown) return;

            const reachedBottom = scrollBox1.scrollTop + scrollBox1.clientHeight >= scrollBox1.scrollHeight - 4;
            if (reachedBottom) {
                box2Shown = true;
                playSoftClick();
                regBox2.style.display = "flex";
                
                requestAnimationFrame(() => {
                    regBox2.classList.add("show-below");
                });
            }
        });
    }

    // ==========================================
    // 4. PRICE LIST: DATA & CAROUSEL 3D
    // ==========================================
    const priceData = {
        general: {
            title: "General",
            subtitle: "Pilih paket yang kamu inginkan untuk melihat detail & melakukan booking",
            items: [
                {
                    name: "Simple Reading",
                    price: "Rp10.000",
                    cards: "1 Question • 1 Card + 1 Oracle",
                    desc: "A simple reading cards 1 detail explained to seek what going on about your current situation."
                },
                {
                    name: "Yes / No",
                    price: "Rp10.000",
                    cards: "1 Lenormand / Tarot + 1 Oracle",
                    desc: "A simple yes/no about things that you decided and get a straight simple explanation."
                },
                {
                    name: "General Spread Reading",
                    price: "Rp20.000",
                    cards: "3 Cards + 1 Oracle",
                    desc: "Pull of what you been through lately, only 1 question, can do it for weekly/day reading energy."
                },
                {
                    name: "Saint of Clarity Reading",
                    price: "Rp35.000",
                    cards: "4 Cards + 2 Oracle",
                    desc: "Deep answer of what struggle you been through like how to grow, seek potential, and best to take an action."
                },
                {
                    name: "Saint of Divine Reading",
                    price: "Rp45.000",
                    cards: "Up to 3 Questions",
                    desc: "Deep answer of what you need to know, this offers more questions up to 3 questions on how you gonna grow and take care of the things you struggle. This package is good for monthly reading."
                },
                {
                    name: "Goddes Guidance Reading",
                    price: "Rp60.000",
                    cards: "7 Tarot Cards + 3 Oracle",
                    desc: "This package is full reading for 5 questions, divine answer for what you want to ask, choosing any guidance and situation that you been struggling with that need detailed explanation. This can be used for yearly reading."
                }
            ]
        },

        doorOfLife: {
            title: "Door of Life",
            subtitle: "Pilih paket yang kamu inginkan untuk melihat detail & melakukan booking",
            items: [
                {
                    name: "Past Life Reflection",
                    price: "Rp85.000",
                    cards: "5 Deck Past Life Oracle + 3 Oracle Angel + 4 Tarot",
                    desc: "Is to seek what the thing in the past that you doing dan kaitannya dengan present time seperti apa."
                },
                {
                    name: "Dream Interpretation",
                    price: "Rp40.000",
                    cards: "6 Cards Spread",
                    desc: "When you woke up and get a weird & message on your dream that u felt familiar, it could be carried a message from universe. This spread card is help you to seek the deep meaning of the dreams using 6 cards help you to know what the meaning and what message that carried to reveal it."
                },
                {
                    name: "The Lost of Heart (Pet & Friendship)",
                    price: "Rp25.000",
                    cards: "Pet & Friendship Spread",
                    desc: "Seek a little heart on your soul that you need to know what their truly feeling about you and how to understand them better, this card help you to tell how your appearance is affect to them."
                },
                {
                    name: "Shadow Works Spread",
                    price: "Rp70.000",
                    cards: "Deep Self Discovery Spread",
                    desc: "This spread is help you to explore hidden part of yourself that what pattern is matters to you and what things you should act and heal without feel anxiety, this help for you to discover yourself deeply this card recommend for relationship and work issue life."
                }
            ]
        },

        interactive: {
            title: "Interactive",
            subtitle: "Pilih paket yang kamu inginkan untuk melihat detail & melakukan booking",
            items: [
                {
                    name: "Chat (30 Minutes)",
                    price: "Rp45.000",
                    cards: "Live Chat Session • Via Booking",
                    desc: ""
                },
                {
                    name: "Chat (45 Minutes)",
                    price: "Rp55.000",
                    cards: "Live Chat Session • Via Booking",
                    desc: ""
                },
                {
                    name: "Chat (60 Minutes)",
                    price: "Rp70.000",
                    cards: "Live Chat Session • Via Booking",
                    desc: ""
                },
                {
                    name: "Call (30 Minutes)",
                    price: "Rp60.000",
                    cards: "Live Call Session • Via Booking",
                    desc: ""
                },
                {
                    name: "Call (45 Minutes)",
                    price: "Rp80.000",
                    cards: "Live Call Session • Via Booking",
                    desc: ""
                },
                {
                    name: "Call (60 Minutes)",
                    price: "Rp100.000",
                    cards: "Live Call Session • Via Booking",
                    desc: ""
                }
            ]
        },

        lenormand: {
            title: "Lenormand",
            subtitle: "Lenormand cards itu beda yaa sama tarot dia ada 36 cards (untuk deck ku) dan ada juga deck yg lebih. Untuk arti kartunya lebih ke point yg tegas, sifat² yang hrus km lakuin tapi lebih to the point and sassy yaa. Cara bacanya juga beda sama tarot untuk lenormand 1 kartu ada arti yang pasti dan dasarnya. Kalo tarot itu nyebar ke berbagai artian dan kadang bisa positif dan negatif, lenormand ini kartu yang kalo ada kartu lain artinya lebih jelas dan tegas ya.",
            items: [
                {
                    name: "Unveil Journey",
                    price: "Rp15.000",
                    cards: "3 Cards",
                    desc: "This help for what you been confused about your journey and help to make you know it better."
                },
                {
                    name: "About the Energy",
                    price: "Rp25.000",
                    cards: "5 Cards",
                    desc: "This to seek energy deeper rather is good or not for you."
                },
                {
                    name: "Full House Spread",
                    price: "Rp35.000",
                    cards: "8 Cards",
                    desc: "This spread help you to make yourself comfortable and not feeling overwhelmed, this help you to guide the future & present time."
                },
                {
                    name: "Grand House",
                    price: "Rp45.000",
                    cards: "10 Cards",
                    desc: "This full reading to know whole situation clearly that you need to unlock more energy and to know why that you been struggle."
                }
            ]
        }
    };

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
    let selectedCategoryTitle = "";
    let selectedPackageName = "";
    let selectedPackagePrice = "";

    function updateCarousel() {
        if (!ring) return;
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

    function rotateCarousel(direction) {
        if (isAnimating) return;
        playScrollSound();
        currentAngle += direction * -90;
        activeIndex = (activeIndex + direction + 4) % 4;
        updateCarousel();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => rotateCarousel(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => rotateCarousel(1));

    // Dukungan geser (swipe) di HP
    const stage = document.querySelector(".carousel-stage");
    let startX = 0;
    if (stage) {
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
    }

    // Klik kartu tarot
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

    function openDetailScene(category) {
        const data = priceData[category];
        if (!data) return;

        selectedCategoryTitle = data.title;
        selectedPackageName = data.items[0].name;
        selectedPackagePrice = data.items[0].price;

        detailTitle.textContent = data.title;
        detailSubtitle.textContent = data.subtitle || "Pilih paket yang kamu inginkan, lalu tekan Book Now";

        // Awalnya semua paket TERTUTUP (cards & desc disembunyikan sampai diklik)
        priceContainer.innerHTML = data.items
            .map((item) => `
                <div class="price-item" data-name="${item.name}" data-price="${item.price}">
                    <div class="price-item-header">
                        <span class="price-name">${item.name}</span>
                        <span class="price-value">${item.price}</span>
                    </div>
                    <div class="price-details">
                        <div class="price-details-inner">
                            ${item.cards ? `<p class="price-cards">✦ ${item.cards}</p>` : ""}
                            ${item.desc ? `<p class="price-desc">${item.desc}</p>` : ""}
                        </div>
                    </div>
                </div>
            `)
            .join("");

        const priceItems = priceContainer.querySelectorAll(".price-item");
        priceItems.forEach((el) => {
            el.addEventListener("click", () => {
                const wasSelected = el.classList.contains("selected");

                // Tutup paket lain
                priceItems.forEach((p) => p.classList.remove("selected"));

                if (!wasSelected) {
                    playSelectSound();
                    el.classList.add("selected");
                    selectedPackageName = el.dataset.name;
                    selectedPackagePrice = el.dataset.price;
                } else {
                    playSoftClick();
                }
            });
        });

        detailScene.classList.add("open");
    }

    if (closeDetailBtn) {
        closeDetailBtn.addEventListener("click", () => {
            playScrollSound();
            detailScene.classList.remove("open");
        });
    }

    // ==========================================
    // 5. POPUP BOOK NOW + FORMAT PESAN OTOMATIS
    // ==========================================
    const bookNowBtn = document.getElementById("bookNowBtn");
    const bookModal = document.getElementById("bookModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const selectedPreview = document.getElementById("selectedPreview");
    const linkWA = document.getElementById("linkWA");
    const linkTG = document.getElementById("linkTG");
    const linkIG = document.getElementById("linkIG");
    const linkTW = document.getElementById("linkTW");

    const WA_NUMBER = "6281128700428";
    const TG_USERNAME = "mogarl";

    function getFormattedMessage() {
        return `Hello my darling may i know when you available to reading? I want to reading session ( ${selectedPackageName} - ${selectedCategoryTitle} ) with nominal ${selectedPackagePrice}.`;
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

        [linkIG, linkTW].forEach((btn) => {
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
});