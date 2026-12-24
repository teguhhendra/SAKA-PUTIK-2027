/* =========================================================
   SAKA PUTIK - CARD RENDERER
   Tugas: menggambar kartu dari data card-pattern.js.
   File: js/card-renderer.js
   ========================================================= */

window.SakaCard = (() => {
    const UKURAN_BAKU = 180;

    const WARNA = {
        satuan: "#2980b9",
        puluhan: "#d97706",
        ghost: "rgba(41, 128, 185, 0.20)",
        ghostBorder: "rgba(41, 128, 185, 0.55)"
    };

    function posisiTitik(index) {
        return window.SakaCardPattern.getPosisi(index);
    }

    function buatTitik(index, opsi = {}) {
        const posisi = posisiTitik(index);

        if (!posisi) return "";

        const {
            unit = 1,
            draggable = false,
            ghost = false,
            half = "",
            dotIndex = index
        } = opsi;

        if (ghost) {
            return `
                <span
                    class="saka-card-ghost-dot"
                    data-ghost-slot="${dotIndex}"
                    data-half="${half}"
                    style="
                        position:absolute;
                        left:${posisi.left}%;
                        top:${posisi.top}%;
                        width:25%;
                        aspect-ratio:1;
                        box-sizing:border-box;
                        border-radius:50%;
                        border:2px dashed ${WARNA.ghostBorder};
                        background:${WARNA.ghost};
                        transform:translate(-50%,-50%);
                    ">
                </span>
            `;
        }

        const warna = unit === 10 ? WARNA.puluhan : WARNA.satuan;
        const isi = unit === 10
            ? `<span style="font-size:clamp(7px, 0.42em, 11px);font-weight:800;color:white;">10</span>`
            : "";

        return `
            <span
                class="saka-dot ${draggable ? "saka-draggable-dot" : ""}"
                data-dot-index="${dotIndex}"
                data-unit="${unit}"
                data-half="${half}"
                ${draggable ? 'draggable="true"' : ""}
                style="
                    position:absolute;
                    left:${posisi.left}%;
                    top:${posisi.top}%;
                    width:25%;
                    aspect-ratio:1;
                    border-radius:50%;
                    background:${warna};
                    transform:translate(-50%,-50%);
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    box-sizing:border-box;
                    cursor:${draggable ? "grab" : "default"};
                ">
                ${isi}
            </span>
        `;
    }

    function buatBagian(bagian, opsi = {}) {
        const {
            unit = 1,
            draggable = false,
            ghost = false,
            half = ""
        } = opsi;

        const posisi = bagian.positions || [];

        const titik = posisi.map((index, urutan) =>
            buatTitik(index, {
                unit,
                draggable,
                ghost,
                half,
                dotIndex: urutan
            })
        ).join("");

        return `
            <div
                class="saka-card-half"
                data-card-half="${half}"
                style="
                    position:relative;
                    width:100%;
                    aspect-ratio:1 / 1;
                    box-sizing:border-box;
                    overflow:hidden;
                ">
                ${titik}
            </div>
        `;
    }

    function render(target, opsi = {}) {
        const elemen = typeof target === "string"
            ? document.querySelector(target)
            : target;

        if (!elemen) {
            throw new Error("Elemen tujuan kartu tidak ditemukan.");
        }

        const {
            type = "saka",
            variant = "normal",
            size = UKURAN_BAKU,
            unit = type === "tens" ? 10 : 1,
            draggable = false,
            top,
            bottom
        } = opsi;

        let kartu;

        if (top && bottom) {
            kartu = {
                ...opsi,
                top,
                bottom,
                unit
            };
        } else {
            throw new Error(
                "Data top dan bottom harus diberikan melalui SakaCardPattern."
            );
        }

        const ghost = variant === "ghost";
        const ukuran = Number(size) || UKURAN_BAKU;
        const warnaLatar = unit === 10 ? "#fff0d9" : "#fff9c4";
        const warnaGaris = unit === 10 ? "#a65b16" : "#1b5e20";

        const bagianAtas = buatBagian(kartu.top, {
            unit,
            draggable,
            ghost,
            half: "top"
        });

        const bagianBawah = buatBagian(kartu.bottom, {
            unit,
            draggable,
            ghost,
            half: "bottom"
        });

        elemen.innerHTML = `
            <div
                class="saka-card ${variant === "reference" ? "saka-card-reference" : ""} ${ghost ? "saka-card-ghost" : ""}"
                data-card-type="${type}"
                data-card-unit="${unit}"
                style="
                    width:${ukuran}px;
                    max-width:100%;
                    display:flex;
                    flex-direction:column;
                    overflow:hidden;
                    box-sizing:border-box;
                    border:3px solid ${warnaGaris};
                    border-radius:12px;
                    background:${warnaLatar};
                    position:relative;
                    flex-shrink:0;
                    ${variant === "reference" ? "border-width:2px;border-radius:7px;" : ""}
                ">
                ${bagianAtas}
                <div style="height:2px;flex-shrink:0;background:${warnaGaris};"></div>
                ${bagianBawah}
            </div>
        `;

        if (ghost) {
            aktifkanDrop(elemen);
        }

        if (draggable) {
            aktifkanDrag(elemen);
        }

        return elemen.firstElementChild;
    }

    function aktifkanDrag(elemen) {
    elemen.querySelectorAll(".saka-draggable-dot").forEach(titik => {
        titik.addEventListener("dragstart", event => {
            const data = {
                half: titik.dataset.half,
                index: titik.dataset.dotIndex,
                unit: Number(titik.dataset.unit || 1)
            };

            event.dataTransfer.setData(
                "application/json",
                JSON.stringify(data)
            );

            event.dataTransfer.effectAllowed = "copy";
        });
    });
}

    function aktifkanDrop(elemen) {
        elemen.querySelectorAll(".saka-card-ghost-dot").forEach(slot => {
            slot.addEventListener("dragover", event => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "copy";
            });

            slot.addEventListener("drop", event => {
                event.preventDefault();

                let data;

                try {
                    data = JSON.parse(
                        event.dataTransfer.getData("application/json")
                    );
                } catch (error) {
                    return;
                }

                if (!data) return;

                slot.classList.add("is-filled");

                    const warnaTitik = data.unit === 10
                    ? WARNA.puluhan
                    : WARNA.satuan;

                    slot.style.background = warnaTitik;
                    slot.style.border = "2px solid " + warnaTitik;
                    slot.style.borderStyle = "solid";

                    slot.innerHTML = data.unit === 10
                    ? '<span style="color:white;font-size:clamp(7px,0.42em,11px);font-weight:800;">10</span>'
                    : "";

                elemen.dispatchEvent(new CustomEvent("saka:dotdrop", {
                    bubbles: true,
                    detail: {
                        sourceHalf: data.half,
                        sourceIndex: Number(data.index),
                        targetHalf: slot.dataset.half,
                        targetIndex: Number(slot.dataset.ghostSlot)
                    }
                }));
            });
        });
    }

    function renderReference(target, kartu, ukuran = 60) {
        return render(target, {
            ...kartu,
            variant: "reference",
            size: ukuran
        });
    }

    function renderGhost(target, kartu, ukuran = UKURAN_BAKU) {
        const dataGhost = window.SakaCardPattern.buatGhost(kartu);

        return render(target, {
            ...dataGhost,
            variant: "ghost",
            size: ukuran
        });
    }

    return {
        render,
        renderReference,
        renderGhost,
        ukuranBaku: UKURAN_BAKU
    };
})();