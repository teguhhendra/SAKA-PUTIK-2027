
document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("gameSidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const gameContent = document.getElementById("game-content");
    const menuButtons = document.querySelectorAll(".level-menu-item");

    const level = getCurrentLevel();

    // Mengatur tombol buka dan tutup sidebar
    function sembunyikanSidebar() {
        sidebar.classList.add("sidebar-hidden");
        sidebarToggle.classList.add("sidebar-toggle-visible");
    }

    function tampilkanSidebar() {
        sidebar.classList.remove("sidebar-hidden");
        sidebarToggle.classList.remove("sidebar-toggle-visible");
    }

    sidebarToggle.addEventListener("click", function () {
        tampilkanSidebar();
    });

    // Memperbarui tampilan gembok
    function perbaruiMenu() {
        if (window.SakaProgress) {
            window.SakaProgress.perbaruiTampilanGembok();
        }
    }

    perbaruiMenu();

    // Mengatur tampilan ketika salah satu menu dipilih
    menuButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const menu = button.dataset.menu;

            // Periksa apakah aktivitas boleh dibuka
            if (menu !== "hasil") {

                const bolehDibuka =
                    window.SakaProgress &&
                    window.SakaProgress.aktivitasTerbuka(level, menu);

                if (!bolehDibuka) {
                    return;
                }
            }

            menuButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            sembunyikanSidebar();

            let judul = "";
            let pesan = "";

            switch (menu) {

                case "mencoba":
                    judul = "AYO MENCOBA!";
                    pesan = "Kegiatan pengenalan dan eksplorasi akan ditampilkan di sini.";
                    break;

                case "berlatih":
                    judul = "MARI BERLATIH!";
                    pesan = "Kegiatan latihan akan ditampilkan di sini.";
                    break;

                case "tantangan":
                    judul = "SELESAIKAN TANTANGAN!";
                    pesan = "Tantangan permainan akan ditampilkan di sini.";
                    break;

                case "hasil":
                    judul = "HASIL BELAJAR";
                    pesan = "Hasil belajar pada level ini akan ditampilkan di sini.";
                    break;
            }

            gameContent.innerHTML = `
                <div class="activity-placeholder">
                    <h2>${judul}</h2>
                    <p>${pesan}</p>
                </div>
            `;

        });

    });

    // Memperbarui gembok jika progres berubah
    document.addEventListener("saka:progress-updated", perbaruiMenu);

    // Menampilkan identitas level
    const indikator = document.getElementById("levelIndicator");

    if (indikator) {
        indikator.textContent = `GAME - LEVEL ${level}`;
    }

});
