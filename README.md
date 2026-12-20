# SortirLab | Menara Hanoi

**Perbandingan Efisiensi Algoritma Menara Hanoi Iteratif dan Rekursif pada Simulasi Pemindahan Paket di Tahap Sortir**

Tugas Besar Analisis Kompleksitas Algoritma, semester ganjil 2026/2027.

Paket teratas dapat dipindahkan ke area kosong atau ke atas paket yang lebih besar. Tujuannya memindahkan tumpukan dari A (penerimaan) ke C (pengiriman) dengan bantuan B (sementara). Nomor 1 menunjukkan paket paling kecil. Model ini menyederhanakan perpindahan tumpukan di gudang. Semua paket sudah terurut sejak awal.

## Membuka aplikasi

Buka `index.html` di Chrome, Safari, atau Firefox terbaru. Pertahankan struktur folder, termasuk `data/`. Aplikasi berjalan secara lokal tanpa server, instalasi paket, atau koneksi internet.

1. Pilih **3 paket** dan **Iteratif**. Tekan **Mulai simulasi**. Jeda lalu gunakan kontrol langkah untuk meninjau susunan.
2. Pilih **Rekursif**. Kedua cara menghasilkan urutan yang sama, dengan 7 langkah sampai semua paket tiba di C.
3. Ganti jumlah paket menjadi 4. Perpindahan pertama berubah dari A ke C menjadi A ke B. Totalnya 15 langkah.
4. Buka **Perbandingan**. Pilih batas atas 2–20 dan tekan **Uji ulang**. Program mengukur kedua metode untuk semua n dari 1 sampai batas tersebut. Pilihan di panel animasi hanya mengubah simulasi.
5. Pilih skala linear atau logaritmik. Gerakkan kursor atau sentuh grafik untuk melihat angka masing-masing titik. Geser tabel untuk melihat semua baris. Tekan **CSV** untuk menyimpan median sebelum memuat ulang halaman.

Animasi dibatasi 1–10 paket, sampai 1.023 langkah. Untuk 20 paket ada 1.048.575 langkah sehingga pengujian waktu dijalankan tanpa animasi.

## Berkas utama

| Berkas | Fungsi |
|---|---|
| `index.html`, `style.css` | Antarmuka dan tata letak responsif |
| `hanoi.js` | Fungsi solve, pemindahan sah, dan pengukuran waktu |
| `app.js` | Animasi SVG, kontrol, grafik, tabel, dan ekspor |
| `benchmark.js` | Eksperimen Node.js dari 1 hingga 20 paket |
| `data/hasil.js` | Lingkungan, sampel mentah dan median untuk tampilan awal |
| `data/median.csv` | Ringkasan eksperimen dalam milidetik |
| `tests/hanoi.test.js` | Uji tiap perpindahan, hasil akhir, input dan median |
| `GITHUB.md` | Cara mengunggah proyek dan menyalakan GitHub Pages |

## Cara kerja

- **Iteratif.** Untuk n ganjil, pasangan area berulang dalam urutan AC, AB, BC. Untuk n genap, gunakan AB, AC, BC. Arah perpindahan dipilih dari isi kedua puncak. Setiap putaran memindahkan tepat satu paket.
- **Rekursif.** Untuk memindahkan n paket, pindahkan n − 1 ke area sementara, lalu pindahkan paket terbesar ke tujuan. Pindahkan kembali n − 1 paket dari area sementara ke tujuan. Kasus n = 0 langsung berhenti.
- Kedua metode menggunakan 2ⁿ − 1 langkah, sehingga waktunya Θ(2ⁿ). Di luar tiga tumpukan yang memuat n paket, kontrol iteratif memakai Θ(1) ruang dan rekursi memakai Θ(n) ruang panggilan. Riwayat animasi memerlukan Θ(2ⁿ) dan hanya dibuat saat simulasi.

## Menguji melalui Terminal (opsional)

Buka Terminal di folder proyek. Eksperimen awal menggunakan Node.js v24.24.0. Tidak ada dependensi tambahan.

```sh
node --test
node benchmark.js
```

Perintah pertama menjalankan 22 tes. Perintah kedua mengganti dua berkas hasil di `data/`. Simpan salinan jika ingin mempertahankan data awal. Muat ulang halaman setelah eksperimen. Pengujian dari tombol web hanya mengubah hasil di tab saat ini.

Setelah pemanasan, program mencatat sembilan sampel per metode dan ukuran, dengan urutan metode dibalik setiap putaran. Setiap sampel mengukur satu kelompok berisi ceil(262144 / (2ⁿ − 1)) penyelesaian dan membagi durasi dengan ukuran kelompok. Program memakai performance.now(), termasuk inisialisasi rak dan validasi. Grafik menggunakan median dalam ms per penyelesaian. Beban komputer dan mesin JavaScript dapat mengubah hasil.

## Referensi

- [Wolfram MathWorld, Tower of Hanoi](https://mathworld.wolfram.com/TowerofHanoi.html)
- [Runestone Academy, Tower of Hanoi](https://runestone.academy/ns/books/published/pythonds3/Recursion/TowerofHanoi.html)
- [Node.js, Performance measurement APIs](https://nodejs.org/api/perf_hooks.html)

