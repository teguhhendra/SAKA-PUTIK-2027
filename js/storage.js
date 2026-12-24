
/* ==================================================
   [PENYIMPANAN DATA]
   Mengelola penyimpanan progres dan skor siswa.
   ================================================== */

// [MENDAPATKAN IDENTITAS SISWA]
function getStorageStudentKey() {
    return localStorage.getItem("studentKey_Saka") || "siswa_tamu";
}

// [MEMBUAT NAMA KUNCI PENYIMPANAN]
function createStorageKey(dataName) {
    const studentKey = getStorageStudentKey();

    return `SAKAPUTIK_${studentKey}_${dataName}`;
}

// [MENYIMPAN DATA]
function saveData(dataName, value) {
    try {
        const key = createStorageKey(dataName);

        localStorage.setItem(key, JSON.stringify(value));

        return true;
    } catch (error) {
        console.error("Gagal menyimpan data:", error);

        return false;
    }
}

// [MEMBACA DATA]
function loadData(dataName, defaultValue = null) {
    try {
        const key = createStorageKey(dataName);
        const savedData = localStorage.getItem(key);

        if (savedData === null) {
            return defaultValue;
        }

        return JSON.parse(savedData);
    } catch (error) {
        console.error("Gagal membaca data:", error);

        return defaultValue;
    }
}

// [MENGHAPUS DATA TERTENTU]
function removeData(dataName) {
    const key = createStorageKey(dataName);

    localStorage.removeItem(key);
}

// [MENYIMPAN PROGRES LEVEL]
function saveProgress(level) {
    return saveData("progres", level);
}

// [MEMBACA PROGRES LEVEL]
function loadProgress() {
    return loadData("progres", 1);
}

// [MENYIMPAN SKOR AKTIVITAS]
function saveActivityScore(level, score) {
    const scores = loadData("skor_aktivitas", {});

    scores[level] = score;

    return saveData("skor_aktivitas", scores);
}

// [MEMBACA SELURUH SKOR AKTIVITAS]
function loadActivityScores() {
    return loadData("skor_aktivitas", {});
}
