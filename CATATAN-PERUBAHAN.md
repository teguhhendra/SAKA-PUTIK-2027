# CATATAN PERUBAHAN PROYEK SAKA PUTIK

## Baseline 1.0
- Sumber: `SAKA PUTIK BARU 2027-20261129T044535Z-1-001.zip`
- Tanggal diterima: 29 November 2026.
- Baseline ini menjadi dasar pengembangan lanjutan.

## Versi 1.1 — Penyempurnaan tampilan Aktivitas 2
Tanggal: 29 November 2026

### File yang diubah
1. `js/game1.js`
2. `css/game.css`

### Perubahan pada Aktivitas 2
- Kartu sumber dan kartu tujuan memakai struktur kelas kartu SAKA PUTIK yang sama dengan Aktivitas 1 Level 1.
- Warna dasar kartu kuning muda, garis tepi hijau, dan titik biru mengikuti gaya kartu Aktivitas 1.
- Kedua kartu utama tetap berdampingan dan masing-masing tersusun dari dua bagian persegi atas-bawah.
- Kartu tujuan memiliki tepat 10 ghost dot: 5 pada bagian atas dan 5 pada bagian bawah.
- Ghost dot memakai lingkaran transparan dengan garis tepi putus-putus.
- Petunjuk permainan ditempatkan dalam kotak tersendiri.
- Kartu referensi menampilkan pola titik SAKA PUTIK untuk nilai 1 sampai 10.
- Kartu referensi memakai kartu mini dengan proporsi yang sama dan disusun satu baris pada layar lebar, menjadi dua baris pada layar lebih sempit.
- Drag and drop tetap menggunakan urutan pola SAKA PUTIK.

### Bagian yang tidak diubah
- Kode Aktivitas 1 Level 1.
- `js/card-pattern.js`.
- `js/card-renderer.js`.
- `game.html` dan urutan pemanggilan script.
- Sistem navigasi, audio, dan progres.

### Pemeriksaan
- Sintaks `js/game1.js` diperiksa dengan `node --check` dan tidak ditemukan kesalahan sintaks.
- Pengujian visual dan drag-and-drop di browser tetap perlu dilakukan oleh pengguna setelah mengunduh versi ini.
