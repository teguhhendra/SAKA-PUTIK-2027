
/* ==================================================
   NAVIGASI HALAMAN SAKA PUTIK
   ================================================== */

/* BERANDA */
function goHome() {
    window.location.href = "index.html";
}

/* MENU UTAMA */
function goMenu() {
    window.location.href = "menu.html";
}

/* PETUNJUK */
function goInstructions() {
    window.location.href = "petunjuk.html";
}

/* NAVIGASI ENAM LEVEL */
function goGame(level = 1) {
    const halamanLevel = {
        1: "game.html",
        2: "game2.html",
        3: "game3.html",
        4: "game4.html",
        5: "game5.html",
        6: "game6.html"
    };

    if (!halamanLevel[level]) return;

    window.location.href = halamanLevel[level];
}

/* RAPOR */
function goReport() {
    window.location.href = "rapor.html";
}

/* TIM PENGEMBANG */
function goDevelopers() {
    window.location.href = "tim-pengembang.html";
}

/* MEMBACA LEVEL AKTIF */
function getCurrentLevel() {
    const params = new URLSearchParams(window.location.search);
    const levelURL = Number(params.get("level"));

    if (Number.isInteger(levelURL) && levelURL >= 1 && levelURL <= 6) {
        return levelURL;
    }

    const namaHalaman = window.location.pathname.split("/").pop();

    const daftarLevel = {
        "game.html": 1,
        "game2.html": 2,
        "game3.html": 3,
        "game4.html": 4,
        "game5.html": 5,
        "game6.html": 6
    };

    return daftarLevel[namaHalaman] || 1;
}
