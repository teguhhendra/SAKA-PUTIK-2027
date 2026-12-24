
/* ==================================================
   [PENGATUR UTAMA APLIKASI]
   Menjalankan proses awal SAKA PUTIK.
   ================================================== */

// [MENGENALI HALAMAN AKTIF]
function getCurrentPage() {
    const fileName = window.location.pathname
        .split("/")
        .pop();

    return fileName || "index.html";
}

// [INISIALISASI APLIKASI]
function initializeApp() {
    const currentPage = getCurrentPage();

    // Menyimpan informasi halaman pada elemen body
    document.body.dataset.page = currentPage;

    console.log("SAKA PUTIK berhasil dimuat.");
    console.log("Halaman aktif:", currentPage);
}

// [MENJALANKAN APLIKASI SETELAH HTML SIAP]
document.addEventListener("DOMContentLoaded", initializeApp);
