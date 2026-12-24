
/* ==================================================
   SAKA PUTIK - IDENTITAS DAN PROGRES SISWA
   Penyimpanan sementara menggunakan localStorage.
   ================================================== */

(function () {
    "use strict";

    const STORAGE_KEY = "sakaPutikData";

    // Aktivitas yang harus diselesaikan secara berurutan.
    const STRUKTUR_LEVEL = {
        1: ["1", "2", "3", "4"],
        2: ["mencoba", "berlatih", "tantangan"],
        3: ["mencoba", "berlatih", "tantangan"],
        4: ["mencoba", "berlatih", "tantangan"],
        5: ["mencoba", "berlatih", "tantangan"],
        6: ["mencoba", "berlatih", "tantangan"]
    };

    function bacaData() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
                students: {}
            };
        } catch (error) {
            return { students: {} };
        }
    }

    function simpanData(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function buatKunciSiswa(nama, kelas, nomorAbsen) {
        return [
            nama.trim().toLowerCase(),
            kelas.trim().toLowerCase(),
            String(nomorAbsen).trim()
        ].join("|");
    }

    function ambilIdentitas() {
        const data = bacaData();
        const kunci = localStorage.getItem("sakaPutikActiveStudent");

        if (!kunci || !data.students[kunci]) return null;

        return data.students[kunci].identity;
    }

    function ambilProgresSiswa() {
        const data = bacaData();
        const kunci = localStorage.getItem("sakaPutikActiveStudent");

        if (!kunci || !data.students[kunci]) return null;

        return data.students[kunci].progress;
    }

    // MENDAFTARKAN / MEMBUKA IDENTITAS SISWA
    function masukSiswa(nama, kelas, nomorAbsen) {
        if (!nama || !kelas || !nomorAbsen) {
            alert("Nama, kelas, dan nomor absen harus diisi.");
            return false;
        }

        const identity = {
            nama: String(nama).trim(),
            kelas: String(kelas).trim(),
            nomorAbsen: String(nomorAbsen).trim()
        };

        const kunci = buatKunciSiswa(
            identity.nama,
            identity.kelas,
            identity.nomorAbsen
        );

        const data = bacaData();

        if (!data.students[kunci]) {
            data.students[kunci] = {
                identity: identity,
                progress: {
                    levels: {},
                    lastLevel: 1,
                    updatedAt: new Date().toISOString()
                }
            };
        }

        simpanData(data);
        localStorage.setItem("sakaPutikActiveStudent", kunci);

        return true;
    }

    // MENGAKHIRI SESI SISWA
    function keluarSiswa() {
        localStorage.removeItem("sakaPutikActiveStudent");
    }

    // MEMERIKSA STATUS LEVEL
    function levelTerbuka(level) {
        if (level === 1) return true;

        const progress = ambilProgresSiswa();
        if (!progress) return false;

        const sebelumnya = progress.levels[level - 1];

        return Boolean(sebelumnya && sebelumnya.completed);
    }

    // MEMERIKSA STATUS AKTIVITAS
    function aktivitasTerbuka(level, activityId) {
        if (!levelTerbuka(level)) return false;

        const daftar = STRUKTUR_LEVEL[level];
        if (!daftar) return false;

        const index = daftar.indexOf(String(activityId));
        if (index === -1) return false;

        if (index === 0) return true;

        const progress = ambilProgresSiswa();
        if (!progress) return false;

        const aktivitasSebelumnya = daftar[index - 1];
        const status = progress.levels[level];

        return Boolean(
            status &&
            status.activities &&
            status.activities[aktivitasSebelumnya] &&
            status.activities[aktivitasSebelumnya].completed
        );
    }

    // MENYELESAIKAN AKTIVITAS DAN MENYIMPAN HASIL
    function selesaikanAktivitas(level, activityId, hasil = {}) {
        activityId = String(activityId);

        if (!aktivitasTerbuka(level, activityId)) {
            return false;
        }

        const data = bacaData();
        const kunci = localStorage.getItem("sakaPutikActiveStudent");

        if (!kunci || !data.students[kunci]) return false;

        const progress = data.students[kunci].progress;

        if (!progress.levels[level]) {
            progress.levels[level] = {
                activities: {},
                completed: false
            };
        }

        progress.levels[level].activities[activityId] = {
            completed: true,
            score: hasil.score ?? null,
            correct: hasil.correct ?? null,
            total: hasil.total ?? null,
            duration: hasil.duration ?? null,
            completedAt: new Date().toISOString()
        };

        // Periksa apakah seluruh aktivitas level telah selesai.
        const semuaSelesai = STRUKTUR_LEVEL[level].every(id => {
            const aktivitas =
                progress.levels[level].activities[id];

            return aktivitas && aktivitas.completed;
        });

        if (semuaSelesai) {
            progress.levels[level].completed = true;

            if (level < 6) {
                progress.lastLevel = Math.max(
                    progress.lastLevel,
                    level + 1
                );
            }
        }

        progress.updatedAt = new Date().toISOString();

        simpanData(data);
        perbaruiTampilanGembok();

        document.dispatchEvent(
            new CustomEvent("saka:progress-updated")
        );

        return true;
    }

    
    // MEMPERBARUI TAMPILAN GEMBOK
    function perbaruiTampilanGembok() {

        // Tombol aktivitas Level 1
        document.querySelectorAll("[data-activity]").forEach(button => {
            const id = button.dataset.activity;
            const terbuka = aktivitasTerbuka(1, id);

            button.disabled = !terbuka;
            button.classList.toggle("locked", !terbuka);

            const nomor = button.querySelector(".mission-number");

            if (nomor) {
                nomor.textContent = terbuka ? id : "🔒";
            }
        });

        // Tombol aktivitas Level 2–6
        const levelAktif = typeof getCurrentLevel === "function"
            ? getCurrentLevel()
            : 1;

        document.querySelectorAll("[data-menu]").forEach(button => {
            const id = button.dataset.menu;

            // Hasil Belajar tidak termasuk urutan aktivitas
            if (id === "hasil") {
                button.disabled = false;
                button.classList.remove("locked");
                return;
            }

            const terbuka = aktivitasTerbuka(levelAktif, id);

            button.disabled = !terbuka;
            button.classList.toggle("locked", !terbuka);

            const nomor = button.querySelector(".mission-number");

            if (nomor) {
                const ikon = {
                    mencoba: "💡",
                    berlatih: "📖",
                    tantangan: "🏆"
                };

                nomor.textContent = terbuka ? ikon[id] : "🔒";
            }
        });

        // Tombol level pada menu utama
        document.querySelectorAll("[data-level]").forEach(button => {
            const level = Number(button.dataset.level);
            const terbuka = levelTerbuka(level);

            button.disabled = !terbuka;
            button.classList.toggle("locked", !terbuka);

            let gembok = button.querySelector(".level-lock");

            if (!terbuka && !gembok) {
                gembok = document.createElement("span");
                gembok.className = "level-lock";
                gembok.textContent = "🔒";
                button.appendChild(gembok);
            }

            if (terbuka && gembok) {
                gembok.remove();
            }
        });
    }

    // API YANG DIGUNAKAN OLEH HALAMAN LAIN
    window.SakaProgress = {
        masukSiswa,
        keluarSiswa,
        ambilIdentitas,
        ambilProgresSiswa,
        levelTerbuka,
        aktivitasTerbuka,
        selesaikanAktivitas,
        perbaruiTampilanGembok
    };

    document.addEventListener("DOMContentLoaded", function () {
        perbaruiTampilanGembok();
    });

})();
