document.addEventListener("DOMContentLoaded", () => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function unlockAudio() {
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    }

    // Suara yang sama seperti tombol Regulasi, Price List, & Dashboard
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

    // Terapkan suara & jeda halus pada tombol Dashboard & Price List
    const navLinks = document.querySelectorAll(".back-nav, .gothic-btn");
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (!href || href === "#") return;

            e.preventDefault();
            playNavClick();

            setTimeout(() => {
                window.location.href = href;
            }, 180);
        });
    });
});