
/* ==================================================
   [SISTEM AUDIO SAKA PUTIK]
   Mengatur musik latar dan suara klik tombol.
   ================================================== */


/* ==================================================
   [1. MUSIK LATAR]
================================================== */

// Pengaturan musik
const bgMusic = document.getElementById("bgMusic");
const muteBtn = document.getElementById("muteBtn");

// Membaca status musik terakhir
let musicMuted = localStorage.getItem("musicMuted");

if (musicMuted === null) {
    musicMuted = "true";
    localStorage.setItem("musicMuted", musicMuted);
}

// Menerapkan status awal musik
if (bgMusic) {
    bgMusic.muted = musicMuted === "true";
}

// Memperbarui tampilan tombol musik
function updateMusicButton() {
    if (!muteBtn) return;

    muteBtn.textContent =
        bgMusic && !bgMusic.muted ? "🔊" : "🔇";
}

// Fungsi ON/OFF musik
async function toggleMusic() {
    if (!bgMusic) {
        console.warn("Elemen musik tidak ditemukan.");
        return;
    }

    if (bgMusic.muted) {
        bgMusic.muted = false;

        try {
            await bgMusic.play();
            localStorage.setItem("musicMuted", "false");
        } catch (error) {
            bgMusic.muted = true;
            localStorage.setItem("musicMuted", "true");

            console.warn("Musik belum dapat diputar:", error);
        }
    } else {
        bgMusic.muted = true;
        localStorage.setItem("musicMuted", "true");
    }

    updateMusicButton();
}

// Menampilkan status tombol saat halaman dibuka
updateMusicButton();


/* ==================================================
   [2. SUARA KLIK TOMBOL]
   Dibuat langsung menggunakan Web Audio API.
================================================== */

// Menyiapkan AudioContext
const ClickAudioContext =
    window.AudioContext || window.webkitAudioContext;

let clickAudioContext = null;

// Fungsi membuat suara klik
function playClickSound() {

    // Jika browser tidak mendukung Web Audio API
    if (!ClickAudioContext) return;

    try {

        // Membuat AudioContext saat pertama kali digunakan
        if (!clickAudioContext) {
            clickAudioContext = new ClickAudioContext();
        }

        // Mengaktifkan AudioContext jika masih tertunda
        if (clickAudioContext.state === "suspended") {
            clickAudioContext.resume();
        }

        const waktu = clickAudioContext.currentTime;

        // Membuat sumber suara
        const oscillator = clickAudioContext.createOscillator();

        // Mengatur karakter suara
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(650, waktu);
        oscillator.frequency.exponentialRampToValueAtTime(
            480,
            waktu + 0.06
        );

        // Mengatur volume suara
        const volume = clickAudioContext.createGain();

        volume.gain.setValueAtTime(0.0001, waktu);
        volume.gain.exponentialRampToValueAtTime(
                0.20,
                waktu + 0.01
        );
        volume.gain.exponentialRampToValueAtTime(
    0.0001,
    waktu + 0.10
        );

        // Menghubungkan sumber suara dan volume
        oscillator.connect(volume);
        volume.connect(clickAudioContext.destination);

        // Memainkan suara
        oscillator.start(waktu);
        oscillator.stop(waktu + 0.08);

    } catch (error) {
        console.warn("Suara klik tidak dapat diputar:", error);
    }
}


/* ==================================================
   [3. SUARA OTOMATIS UNTUK SELURUH TOMBOL]
   Berlaku juga untuk tombol yang dibuat melalui JS.
================================================== */

document.addEventListener("pointerdown", function(event) {
    const tombol = event.target.closest(
        "button, input[type='button'], input[type='submit'], " +
        "input[type='reset'], a[href], [role='button'], [onclick]"
    );

    if (!tombol) return;

    if (
        tombol.disabled ||
        tombol.getAttribute("aria-disabled") === "true"
    ) return;

    playClickSound();
}, true);
