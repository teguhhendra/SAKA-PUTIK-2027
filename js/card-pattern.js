/* =========================================================
   SAKA PUTIK - CARD PATTERN
   Tugas: membentuk pola dan menghasilkan variasi kartu.
   File: js/card-pattern.js
   ========================================================= */

window.SakaCardPattern = (() => {
    // Posisi mengikuti susunan grid 3 x 3.
    const POSISI = {
        0: { left: 25, top: 25 },
        1: { left: 50, top: 25 },
        2: { left: 75, top: 25 },
        3: { left: 25, top: 50 },
        4: { left: 50, top: 50 },
        5: { left: 75, top: 50 },
        6: { left: 25, top: 75 },
        7: { left: 50, top: 75 },
        8: { left: 75, top: 75 }
    };

    // Urutan khas SAKA PUTIK:
    // kiri bawah, kanan bawah, kanan atas, kiri atas, tengah.
    const POLA_SAKA = [6, 8, 2, 0, 4];

    // Pola domino yang digunakan.
    const POLA_DOMINO = {
        0: [],
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };

    // Menyimpan pola yang sudah muncul selama sesi.
    const polaTerpakai = new Set();

    function acak(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function pilihAcak(daftar) {
        return daftar[acak(0, daftar.length - 1)];
    }

    function acakUrutan(daftar) {
        const hasil = [...daftar];

        for (let i = hasil.length - 1; i > 0; i--) {
            const j = acak(0, i);
            [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
        }

        return hasil;
    }

    function buatHalf(jenis, jumlah) {
        if (!Number.isInteger(jumlah) || jumlah < 0) {
            throw new Error("Jumlah titik harus berupa bilangan bulat positif atau nol.");
        }

        if (jenis === "saka") {
            if (jumlah > 5) {
                throw new Error("Pola SAKA PUTIK maksimal 5 titik per bagian.");
            }

            return {
                pattern: "saka",
                count: jumlah,
                positions: POLA_SAKA.slice(0, jumlah)
            };
        }

        if (jenis === "domino") {
            if (jumlah > 6) {
                throw new Error("Pola domino maksimal 6 titik per bagian.");
            }

            return {
                pattern: "domino",
                count: jumlah,
                positions: [...POLA_DOMINO[jumlah]]
            };
        }

        throw new Error("Jenis pola tidak dikenal: " + jenis);
    }

    function buatKartu({
        type = "saka",
        top = 0,
        bottom = 0,
        topPattern,
        bottomPattern,
        unit = 1
    } = {}) {
        if (type === "tens") {
            type = "saka";
            unit = 10;
        }

        const jenisAtas = topPattern || (
            type === "mixed" ? "saka" : type
        );

        const jenisBawah = bottomPattern || (
            type === "mixed" ? "domino" : type
        );

        const bagianAtas = buatHalf(jenisAtas, top);
        const bagianBawah = buatHalf(jenisBawah, bottom);

        return {
            type,
            unit,
            top: bagianAtas,
            bottom: bagianBawah,
            value: (top + bottom) * unit,
            key: [
                jenisAtas,
                bagianAtas.positions.join(","),
                jenisBawah,
                bagianBawah.positions.join(","),
                unit
            ].join("|")
        };
    }

    function daftarPembagian(total, jenis) {
        const hasil = [];

        for (let atas = 0; atas <= total; atas++) {
            const bawah = total - atas;

            const batasAtas = jenis === "domino" ? 6 : 5;
            const batasBawah = jenis === "domino" ? 6 : 5;

            if (atas <= batasAtas && bawah <= batasBawah) {
                hasil.push([atas, bawah]);
            }
        }

        return hasil;
    }

    function buatKandidat(total, jenis) {
        if (jenis === "saka" || jenis === "domino") {
            return daftarPembagian(total, jenis).map(([atas, bawah]) =>
                buatKartu({
                    type: jenis,
                    top: atas,
                    bottom: bawah
                })
            );
        }

        if (jenis === "mixed") {
            const hasil = [];

            for (const polaAtas of ["saka", "domino"]) {
                for (const polaBawah of ["saka", "domino"]) {
                    const maksimumAtas = polaAtas === "saka" ? 5 : 6;
                    const maksimumBawah = polaBawah === "saka" ? 5 : 6;

                    for (let atas = 0; atas <= total; atas++) {
                        const bawah = total - atas;

                        if (
                            atas <= maksimumAtas &&
                            bawah <= maksimumBawah
                        ) {
                            hasil.push(
                                buatKartu({
                                    type: "mixed",
                                    top: atas,
                                    bottom: bawah,
                                    topPattern: polaAtas,
                                    bottomPattern: polaBawah
                                })
                            );
                        }
                    }
                }
            }

            return hasil;
        }

        throw new Error("Generator tidak mengenali jenis kartu: " + jenis);
    }

    function generate({
        type = "mixed",
        minTotal = 1,
        maxTotal = 10,
        allowedTotals = null,
        unit = 1,
        avoidRepeat = true,
        resetWhenExhausted = true
    } = {}) {
        const jenis = type === "tens" ? "saka" : type;

        const daftarNilai = allowedTotals
            ? allowedTotals.filter(n => Number.isInteger(n) && n >= minTotal && n <= maxTotal)
            : Array.from(
                { length: maxTotal - minTotal + 1 },
                (_, i) => minTotal + i
            );

        if (!daftarNilai.length) {
            throw new Error("Tidak ada nilai yang memenuhi aturan generator.");
        }

        let semuaKandidat = [];

        for (const total of daftarNilai) {
            semuaKandidat.push(...buatKandidat(total, jenis));
        }

        // Terapkan nilai satuan atau puluhan.
        semuaKandidat = semuaKandidat.map(kartu => ({
            ...kartu,
            type: type === "tens" ? "tens" : kartu.type,
            unit: type === "tens" ? 10 : unit,
            value: (kartu.top.count + kartu.bottom.count) *
                (type === "tens" ? 10 : unit)
        }));

        if (!semuaKandidat.length) {
            throw new Error("Tidak ditemukan kombinasi pola yang sesuai.");
        }

        let tersedia = avoidRepeat
            ? semuaKandidat.filter(kartu => !polaTerpakai.has(kartu.key))
            : semuaKandidat;

        if (!tersedia.length && avoidRepeat && resetWhenExhausted) {
            polaTerpakai.clear();
            tersedia = semuaKandidat;
        }

        if (!tersedia.length) {
            throw new Error("Semua kombinasi pola sudah digunakan.");
        }

        const hasil = pilihAcak(tersedia);

        if (avoidRepeat) {
            polaTerpakai.add(hasil.key);
        }

        return hasil;
    }

    function buatGhost(kartu) {
        if (!kartu || !kartu.top || !kartu.bottom) {
            throw new Error("Data kartu untuk ghost dot tidak lengkap.");
        }

        return {
            ...kartu,
            variant: "ghost",
            top: {
                ...kartu.top,
                positions: [...kartu.top.positions]
            },
            bottom: {
                ...kartu.bottom,
                positions: [...kartu.bottom.positions]
            }
        };
    }

    function resetRiwayat() {
        polaTerpakai.clear();
    }

    function getPosisi(index) {
        return POSISI[index] || null;
    }

    return {
        buatHalf,
        buatKartu,
        generate,
        buatGhost,
        getPosisi,
        resetRiwayat,
        polaSaka: [...POLA_SAKA],
        polaDomino: { ...POLA_DOMINO }
    };
})();