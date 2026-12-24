
/* ==================================================
   [GAME 1 - PENGATUR UTAMA]
   Mengatur fungsi dasar halaman permainan SAKA PUTIK.
   ================================================== */


/* [ELEMEN HALAMAN] */

const gameSidebar = document.getElementById("gameSidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const btnMulaiGame = document.getElementById("btnMulaiGame");
const gameContent = document.getElementById("game-content");

const activityButtons = document.querySelectorAll(
    ".mission-item[data-activity]"
);

const btnHasilBelajar = document.getElementById(
    "btnHasilBelajar"
);


/* ==================================================
   [SIDEBAR AKTIVITAS]
   Membuka dan menyembunyikan menu aktivitas.
   ================================================== */

/* ==================================================
   [SIDEBAR AKTIVITAS]
   Membuka dan menyembunyikan menu aktivitas.
   ================================================== */

if (sidebarToggle && gameSidebar) {

    sidebarToggle.addEventListener("click", function () {

        // Periksa apakah sidebar sedang tersembunyi
        const sidebarTersembunyi =
            gameSidebar.classList.contains("sidebar-hidden");

        if (sidebarTersembunyi) {

            // Tampilkan kembali sidebar
            gameSidebar.classList.remove("sidebar-hidden");

            // Sembunyikan tombol pembuka sidebar
            sidebarToggle.classList.remove("sidebar-toggle-visible");

        } else {

            // Sembunyikan sidebar
            gameSidebar.classList.add("sidebar-hidden");

            // Tampilkan tombol pembuka sidebar
            sidebarToggle.classList.add("sidebar-toggle-visible");

        }

    });

}


/* ==================================================
   [MULAI GAME]
   Membuka Aktivitas 1 setelah tombol ditekan.
   ================================================== */

if (btnMulaiGame) {

    btnMulaiGame.addEventListener("click", function () {

        mulaiAktivitasSatu();

    });

}
/* [TOMBOL MULAI EKSPLORASI] */

gameContent.addEventListener("click", function (event) {

    if (event.target.id === "btnMulaiEksplorasi") {

        bukaEksplorasiKartu();

    }

});


/* [AKTIVITAS SATU] */

/* ==================================================
   [AKTIVITAS 1 - MENGENALI POLA KARTU]
   Membuka Aktivitas 1 dan menyembunyikan sidebar.
   ================================================== */

function mulaiAktivitasSatu() {

    // Sembunyikan sidebar
    gameSidebar.classList.add("sidebar-hidden");

    // Tampilkan tombol untuk membuka sidebar kembali
    sidebarToggle.classList.add("sidebar-toggle-visible");

    // Tampilkan halaman pembuka Aktivitas 1
    gameContent.innerHTML = `
        <div class="activity-placeholder">

            <h2>AYO, MENGENALI POLA KARTU SAKA PUTIK!</h2>

            <p>
                Mari kita mengenal pola titik pada kartu
                SAKA PUTIK dari nilai 1 sampai 10.
            </p>

            <p>
                Aktivitas ini akan membantu kamu
                mengenali pola titik pada kartu.
            </p>

            <button
                class="btn-start-level"
                id="btnMulaiEksplorasi"
                type="button">
                MULAI EKSPLORASI
            </button>

        </div>
    `;

    console.log("Aktivitas 1 berhasil dibuka.");

}


// AKTIVITAS 2: MARI BERMAIN PINDAH TITIK
function mulaiAktivitasDua() {

    gameSidebar.classList.add("sidebar-hidden");
    sidebarToggle.classList.add("sidebar-toggle-visible");

    // ==========================================
    // DATA DAN POLA TITIK
    // ==========================================

    const posisiSaka = [6, 8, 2, 0, 4];

    const koordinatTitik = {
        0: { kiri: 25, atas: 25 },
        1: { kiri: 50, atas: 25 },
        2: { kiri: 75, atas: 25 },
        3: { kiri: 25, atas: 50 },
        4: { kiri: 50, atas: 50 },
        5: { kiri: 75, atas: 50 },
        6: { kiri: 25, atas: 75 },
        7: { kiri: 50, atas: 75 },
        8: { kiri: 75, atas: 75 }
    };

    const polaDomino = {
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };

    const pembagianNilai = {
        2: [[1, 1]],
        3: [[1, 2], [2, 1]],
        4: [[1, 3], [2, 2], [3, 1]],
        5: [[1, 4], [2, 3], [3, 2], [4, 1]],
        6: [[2, 4], [3, 3], [4, 2], [6, 0]],
        7: [[2, 5], [3, 4], [4, 3], [6, 1]],
        8: [[2, 6], [3, 5], [4, 4], [6, 2]],
        9: [[3, 6], [4, 5], [6, 3]],
        10: [[4, 6], [6, 4]]
    };

    if (!window.sakaPolaAktivitas2) {
        window.sakaPolaAktivitas2 = new Set();
    }

    let jumlahBenar = 0;
    let soalAktif = null;
    const titikTerpakai = new Set();
    const titikTerisi = new Set();

    function acakDari(daftar) {
        return daftar[Math.floor(Math.random() * daftar.length)];
    }

    function buatPolaSaka(jumlah) {
        return posisiSaka.slice(0, jumlah);
    }

    function buatPolaHalf(jumlah) {

        if (jumlah === 0) return [];

        const pilihan = [buatPolaSaka(jumlah)];

        if (polaDomino[jumlah]) {
            pilihan.push(polaDomino[jumlah]);
        }

        return [...acakDari(pilihan)];
    }

    // ==========================================
    // MEMBUAT SOAL ACAK
    // ==========================================

    function buatSoalAcak() {

        for (let percobaan = 0; percobaan < 500; percobaan++) {

            const nilai = Math.floor(Math.random() * 9) + 2;
            const pembagian = acakDari(pembagianNilai[nilai]);

            const polaAtas = buatPolaHalf(pembagian[0]);
            const polaBawah = buatPolaHalf(pembagian[1]);

            const tujuanAtas = buatPolaSaka(Math.min(nilai, 5));
            const tujuanBawah = buatPolaSaka(Math.max(0, nilai - 5));

            const kunciPola = JSON.stringify({
                nilai,
                polaAtas: [...polaAtas].sort((a, b) => a - b),
                polaBawah: [...polaBawah].sort((a, b) => a - b)
            });

            const samaDenganTujuan =
                JSON.stringify([...polaAtas].sort((a, b) => a - b)) ===
                    JSON.stringify([...tujuanAtas].sort((a, b) => a - b)) &&
                JSON.stringify([...polaBawah].sort((a, b) => a - b)) ===
                    JSON.stringify([...tujuanBawah].sort((a, b) => a - b));

            if (samaDenganTujuan) continue;
            if (window.sakaPolaAktivitas2.has(kunciPola)) continue;

            window.sakaPolaAktivitas2.add(kunciPola);

            return {
                nilai,
                polaAtas,
                polaBawah,
                tujuanAtas,
                tujuanBawah
            };
        }

        window.sakaPolaAktivitas2.clear();
        return buatSoalAcak();
    }

    // ==========================================
    // MEMBUAT TITIK PADA KARTU SUMBER
    // Menggunakan koordinat dan gaya titik yang
    // sama dengan kartu pada Aktivitas 1.
    // ==========================================

    function buatTitikSumber(pola, bagian) {

        return pola.map((posisi, urutan) => {
            const koordinat = koordinatTitik[posisi];
            const idTitik = `${bagian}-${posisi}-${urutan}`;

            return `
                <span
                    class="saka-dot a2-source-dot"
                    draggable="true"
                    data-source-id="${idTitik}"
                    style="
                        left:${koordinat.kiri}%;
                        top:${koordinat.atas}%;
                    "
                    title="Seret titik ini ke Kartu 2">
                </span>
            `;
        }).join("");
    }

    // ==========================================
    // MEMBUAT 5 GHOST DOT PADA SETIAP BAGIAN
    // Total Kartu 2 selalu tepat 10 ghost dot.
    // ==========================================

    function buatGhostDots(bagian) {

        return posisiSaka.map(posisi => {
            const koordinat = koordinatTitik[posisi];

            return `
                <span
                    class="a2-ghost-dot"
                    data-slot-id="${bagian}-${posisi}"
                    style="
                        left:${koordinat.kiri}%;
                        top:${koordinat.atas}%;
                    ">
                </span>
            `;
        }).join("");
    }

    // ==========================================
    // MEMBUAT KARTU SUMBER DAN KARTU TUJUAN
    // Struktur memakai kelas kartu Aktivitas 1.
    // ==========================================

    function tampilkanKartuSumber() {

        return `
            <div class="saka-card a2-main-card">
                <div class="saka-card-half">
                    ${buatTitikSumber(soalAktif.polaAtas, "atas")}
                </div>

                <div class="saka-card-half">
                    ${buatTitikSumber(soalAktif.polaBawah, "bawah")}
                </div>
            </div>
        `;
    }

    function tampilkanKartuTujuan() {

        return `
            <div class="saka-card a2-main-card a2-target-card">
                <div class="saka-card-half">
                    ${buatGhostDots("atas")}
                </div>

                <div class="saka-card-half">
                    ${buatGhostDots("bawah")}
                </div>
            </div>
        `;
    }

    // ==========================================
    // KARTU REFERENSI MINI
    // Pola titik sama dengan kartu Aktivitas 1.
    // ==========================================

    function buatTitikReferensi(pola) {

        return pola.map(posisi => {
            const koordinat = koordinatTitik[posisi];

            return `
                <span
                    class="saka-dot"
                    style="
                        left:${koordinat.kiri}%;
                        top:${koordinat.atas}%;
                    ">
                </span>
            `;
        }).join("");
    }

    function tampilkanReferensi(nilai) {

        const jumlahAtas = Math.min(nilai, 5);
        const jumlahBawah = Math.max(0, nilai - 5);

        return `
            <div class="a2-reference-item">
                <strong>${nilai}</strong>

                <div class="saka-card a2-reference-card">
                    <div class="saka-card-half">
                        ${buatTitikReferensi(buatPolaSaka(jumlahAtas))}
                    </div>

                    <div class="saka-card-half">
                        ${buatTitikReferensi(buatPolaSaka(jumlahBawah))}
                    </div>
                </div>
            </div>
        `;
    }

    // ==========================================
    // TAMPILAN AKTIVITAS 2
    // ==========================================

    gameContent.innerHTML = `
        <div class="activity-container a2-container" id="aktivitasDua">

            <h2>MARI BERMAIN PINDAH TITIK!</h2>

            <div class="a2-instruction-box">
                <strong>Petunjuk permainan</strong>
                <p>
                    Pindahkan titik dari Kartu 1 ke lingkaran putus-putus
                    pada Kartu 2. Susun titik mengikuti pola SAKA PUTIK,
                    mulai dari bagian atas.
                </p>
            </div>

            <div class="a2-reference-area">
                <h3>KARTU REFERENSI</h3>

                <div class="a2-reference-list">
                    ${Array.from({ length: 10 }, (_, i) =>
                        tampilkanReferensi(i + 1)
                    ).join("")}
                </div>
            </div>

            <div class="a2-card-game-area">

                <div class="a2-game-card">
                    <h3>KARTU 1</h3>
                    <p>Kartu sumber titik</p>
                    <div id="kartuSumber"></div>
                </div>

                <div class="a2-game-card">
                    <h3>KARTU 2</h3>
                    <p>Pola tujuan SAKA PUTIK</p>
                    <div id="kartuTujuan"></div>
                </div>

            </div>

            <div class="a2-status-box">
                <p id="pesanAktivitasDua">
                    Seret titik dari Kartu 1 ke lingkaran putus-putus
                    pada Kartu 2.
                </p>

                <p class="a2-progress-text">
                    Latihan benar berturut-turut:
                    <strong id="jumlahLatihanBenar">0 dari 5</strong>
                </p>
            </div>

            <button class="a2-next-button" id="btnSoalBerikutnya" type="button">
                SOAL BERIKUTNYA
            </button>

        </div>
    `;

    // ==========================================
    // MENAMPILKAN SOAL
    // ==========================================

    function tampilkanSoal() {

        soalAktif = buatSoalAcak();
        titikTerpakai.clear();
        titikTerisi.clear();

        document.getElementById("kartuSumber").innerHTML =
            tampilkanKartuSumber();

        document.getElementById("kartuTujuan").innerHTML =
            tampilkanKartuTujuan();

        document.getElementById("pesanAktivitasDua").textContent =
            "Seret titik dari Kartu 1 ke lingkaran putus-putus pada Kartu 2.";

        document.getElementById("btnSoalBerikutnya").style.display = "none";

        window.sakaSoalAktivitas2 = soalAktif;

        aktifkanDragDrop();
    }

    // ==========================================
    // DRAG AND DROP
    // ==========================================

    function aktifkanDragDrop() {

        const sumber = document.querySelectorAll(
            "#kartuSumber .a2-source-dot"
        );

        const tujuan = document.querySelectorAll(
            "#kartuTujuan .a2-ghost-dot"
        );

        sumber.forEach(titik => {

            titik.addEventListener("dragstart", function(event) {

                const id = this.dataset.sourceId;

                if (titikTerpakai.has(id)) {
                    event.preventDefault();
                    return;
                }

                event.dataTransfer.setData("text/plain", id);
                event.dataTransfer.effectAllowed = "move";
            });
        });

        tujuan.forEach(slot => {

            slot.addEventListener("dragover", function(event) {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
            });

            slot.addEventListener("drop", function(event) {

                event.preventDefault();

                const idSumber = event.dataTransfer.getData("text/plain");
                const idSlot = this.dataset.slotId;

                if (!idSumber || titikTerpakai.has(idSumber)) return;
                if (titikTerisi.has(idSlot)) return;

                const urutanTujuan = [
                    ...posisiSaka.map(posisi => `atas-${posisi}`),
                    ...posisiSaka.map(posisi => `bawah-${posisi}`)
                ];

                const slotSeharusnya =
                    urutanTujuan[titikTerisi.size];

                if (idSlot !== slotSeharusnya) {

                    document.getElementById("pesanAktivitasDua").textContent =
                        "Belum tepat. Perhatikan urutan pola SAKA PUTIK.";

                    return;
                }

                titikTerpakai.add(idSumber);
                titikTerisi.add(idSlot);

                this.classList.add("terisi");

                const titikAsal = document.querySelector(
                    `[data-source-id="${idSumber}"]`
                );

                if (titikAsal) {
                    titikAsal.classList.add("sudah-dipindah");
                    titikAsal.draggable = false;
                }

                const jumlahTitik = soalAktif.nilai;

                document.getElementById("pesanAktivitasDua").textContent =
                    `Bagus! ${titikTerisi.size} dari ${jumlahTitik} titik sudah dipindahkan.`;

                if (titikTerisi.size === jumlahTitik) {

                    jumlahBenar++;

                    document.getElementById("jumlahLatihanBenar").textContent =
                        `${jumlahBenar} dari 5`;

                    if (jumlahBenar >= 5) {

                        document.getElementById("pesanAktivitasDua").textContent =
                            "Hebat! Kamu berhasil menyelesaikan 5 latihan berturut-turut!";

                    } else {

                        document.getElementById("pesanAktivitasDua").textContent =
                            "Hebat! Semua titik berhasil dipindahkan sesuai pola SAKA PUTIK.";
                    }

                    document.getElementById("btnSoalBerikutnya").style.display =
                        jumlahBenar >= 5 ? "none" : "block";
                }
            });
        });
    }

    document.getElementById("btnSoalBerikutnya").addEventListener(
        "click",
        tampilkanSoal
    );

    tampilkanSoal();
}


/* ==================================================
   [AKTIVITAS 1 - EKSPLORASI KARTU]
   Menampilkan kartu SAKA PUTIK nilai 1 sampai 10.
   ================================================== */

// Nilai kartu yang sedang ditampilkan
let nilaiKartuEksplorasi = 1;

function perbaruiPenandaEksplorasi() {
    const tombolPanah = document.querySelectorAll(
        ".exploration-card-area .exploration-arrow"
    );

    const tombolAngka = document.querySelectorAll(
        ".exploration-number"
    );

    // // Sembunyikan panah tanpa menghilangkan ruangnya
if (tombolPanah.length >= 2) {
    tombolPanah[0].style.visibility =
        nilaiKartuEksplorasi === 1 ? "hidden" : "visible";

    tombolPanah[1].style.visibility =
        nilaiKartuEksplorasi === 10 ? "hidden" : "visible";
}
    

    // Tandai tombol angka yang sedang aktif
    tombolAngka.forEach(tombol => {
        const angkaTombol = Number(tombol.textContent.trim());

        tombol.classList.toggle(
            "active",
            angkaTombol === nilaiKartuEksplorasi
        );
    });
}



/* [MEMBUAT POLA TITIK] */

function buatTitikKartu(jumlah) {

    // Urutan posisi titik SAKA PUTIK
    const posisiTitik = [
        { kiri: 25, atas: 75 }, // 1. Kiri bawah
        { kiri: 75, atas: 75 }, // 2. Kanan bawah
        { kiri: 75, atas: 25 }, // 3. Kanan atas
        { kiri: 25, atas: 25 }, // 4. Kiri atas
        { kiri: 50, atas: 50 }  // 5. Tengah
    ];

    let tampilanTitik = "";

    for (let i = 0; i < jumlah; i++) {

        tampilanTitik += `
            <span
                class="saka-dot"
                style="
                    left: ${posisiTitik[i].kiri}%;
                    top: ${posisiTitik[i].atas}%;
                ">
            </span>
        `;

    }

    return tampilanTitik;

}


/* [MEMBUAT BAGIAN KARTU] */

function buatBagianKartu(jumlah) {

    return `
        <div class="saka-card-half">
            ${buatTitikKartu(jumlah)}
        </div>
    `;

}


/* [MENAMPILKAN KARTU] */

function tampilkanKartuEksplorasi() {

    const bagianAtas = Math.min(nilaiKartuEksplorasi, 5);
    const bagianBawah = Math.max(nilaiKartuEksplorasi - 5, 0);

    const kartu = document.getElementById("kartuEksplorasi");
    const labelNilai = document.getElementById("labelNilaiKartu");

    kartu.innerHTML = `
        ${buatBagianKartu(bagianAtas)}
        ${buatBagianKartu(bagianBawah)}
    `;

    labelNilai.textContent = nilaiKartuEksplorasi;
    perbaruiPenandaEksplorasi();

}


/* [MEMBUKA TAMPILAN EKSPLORASI] */

function bukaEksplorasiKartu() {

    nilaiKartuEksplorasi = 1;

    gameContent.innerHTML = `

        <div class="exploration-container">

            <h2>AYO, MENGENALI POLA KARTU SAKA PUTIK!</h2>

            <div class="exploration-card-area">

                <button
                    class="exploration-arrow"
                    id="btnKartuSebelumnya"
                    type="button">
                    ◀
                </button>

                <div class="saka-card exploration-card" id="kartuEksplorasi">
                </div>

                <button
                    class="exploration-arrow"
                    id="btnKartuBerikutnya"
                    type="button">
                    ▶
                </button>

            </div>

            <div class="exploration-value">
                NILAI KARTU:
                <span id="labelNilaiKartu">1</span>
            </div>

            <div class="exploration-number-list">

                ${Array.from({ length: 10 }, (_, i) => `
                    <button
                        class="exploration-number"
                        data-value="${i + 1}"
                        type="button">
                        ${i + 1}
                    </button>
                `).join("")}

            </div>

            <button
                class="btn-start-level"
                id="btnSiapAktivitas2"
                type="button">
                SIAP UNTUK BERMAIN?
            </button>

        </div>

    `;

    // Tampilkan kartu pertama
    tampilkanKartuEksplorasi();

    // Navigasi kartu sebelumnya
    document.getElementById("btnKartuSebelumnya")
        .addEventListener("click", function () {

            if (nilaiKartuEksplorasi > 1) {
                nilaiKartuEksplorasi--;
                tampilkanKartuEksplorasi();
            }

        });

    // Navigasi kartu berikutnya
    document.getElementById("btnKartuBerikutnya")
        .addEventListener("click", function () {

            if (nilaiKartuEksplorasi < 10) {
                nilaiKartuEksplorasi++;
                tampilkanKartuEksplorasi();
            }

        });

    // Memilih nilai kartu melalui tombol angka
    document.querySelectorAll(".exploration-number")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                nilaiKartuEksplorasi = Number(button.dataset.value);

                tampilkanKartuEksplorasi();

            });

        });
       
// TOMBOL SELESAI AKTIVITAS 1
document.getElementById("btnSiapAktivitas2")
    .addEventListener("click", function () {

        // Simpan penyelesaian Aktivitas 1
        const berhasil = window.SakaProgress.selesaikanAktivitas(
            1,
            "1"
        );

        if (!berhasil) {
            alert("Progres belum dapat disimpan. Silakan coba kembali.");
            return;
        }

        // Tampilkan kembali sidebar Level 1
        gameSidebar.classList.remove("sidebar-hidden");
        sidebarToggle.classList.remove("sidebar-toggle-visible");

        // Hapus tanda aktif dari semua aktivitas
        activityButtons.forEach(button => {
            button.classList.remove("active");
        });

        // Aktifkan Aktivitas 2
        const aktivitasDua = document.querySelector(
            '.mission-item[data-activity="2"]'
        );

        if (aktivitasDua) {
            aktivitasDua.classList.add("active");
        }

        console.log("Aktivitas 1 selesai. Aktivitas 2 terbuka.");
    });


}


/* ==================================================
   [NAVIGASI AKTIVITAS]
   Menangani klik pada daftar aktivitas.
   ================================================== */


activityButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (button.disabled) {
            return;
        }

        const nomorAktivitas = button.dataset.activity;

        // Aktivitas 1: Mengenali Pola Kartu SAKA PUTIK
        if (nomorAktivitas === "1") {

            mulaiAktivitasSatu();

        }

        // Aktivitas 2: Bermain Pindah Titik
        else if (nomorAktivitas === "2") {

            mulaiAktivitasDua();

        }

    });

});



/* ==================================================
   [HASIL BELAJAR]
   Menyiapkan tombol menuju halaman hasil belajar.
   ================================================== */

if (btnHasilBelajar) {

    btnHasilBelajar.addEventListener("click", function () {

        console.log("Menu Hasil Belajar dipilih.");

    });

}
