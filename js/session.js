
/* ==================================================
   SESI SISWA SAKA PUTIK
   Mengelola identitas dan penyimpanan sesi siswa.
   ================================================== */

// MENGAMBIL IDENTITAS SISWA
function getStudentIdentity() {
    return {
        nama: localStorage.getItem("namaSiswa") || "",
        kelas: localStorage.getItem("kelasSiswa") || "",
        nomorAbsen: localStorage.getItem("nomorAbsenSiswa") || ""
    };
}

// MEMBUAT KUNCI DATA SISWA
function getStudentKey(nama, kelas, nomorAbsen) {
    const identitas =
        `${nama.trim().toLowerCase()}_${kelas.trim().toLowerCase()}_${nomorAbsen}`;

    return identitas
        .replace(/\s+/g, "_")
        .replace(/[^a-z0-9_-]/g, "");
}

// MENYIMPAN IDENTITAS DAN MEMULAI PERMAINAN
function simpanDanMulai() {
    const inputNama = document.getElementById("inputNama");
    const inputKelas = document.getElementById("inputKelas");
    const inputAbsen = document.getElementById("nomorAbsen");

    if (!inputNama || !inputKelas || !inputAbsen) return;

    const nama = inputNama.value.trim();
    const kelas = inputKelas.value.trim();
    const nomorAbsen = inputAbsen.value.trim();

    if (nama === "" || kelas === "" || nomorAbsen === "") {
        alert("Silakan isi nama, kelas, dan nomor absen terlebih dahulu ya! 😊");
        return;
    }

    if (!Number.isInteger(Number(nomorAbsen)) || Number(nomorAbsen) < 1) {
        alert("Nomor absen harus berupa angka minimal 1 ya! 😊");
        return;
    }

    // Memastikan sistem progres tersedia
    if (!window.SakaProgress) {
        alert("Sistem penyimpanan progres belum siap. Silakan muat ulang halaman.");
        return;
    }

    // Menyimpan identitas siswa
    localStorage.setItem("namaSiswa", nama);
    localStorage.setItem("kelasSiswa", kelas);
    localStorage.setItem("nomorAbsenSiswa", nomorAbsen);

    // Membuat kunci identitas siswa
    const studentKey = getStudentKey(nama, kelas, nomorAbsen);
    localStorage.setItem("studentKey_Saka", studentKey);

    // Menghubungkan identitas dengan sistem progres
    window.SakaProgress.masukSiswa(nama, kelas, Number(nomorAbsen));

    // Berpindah ke menu utama
    window.location.href = "menu.html";
}

// MEMBACA IDENTITAS SISWA SAAT INI
function getCurrentStudentKey() {
    return localStorage.getItem("studentKey_Saka") || "";
}
