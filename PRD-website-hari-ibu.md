# PRD: Website Ucapan Selamat Hari Ibu

## 1. Ringkasan
Website satu halaman berbahasa Indonesia berisi ucapan Hari Ibu: judul pembuka besar, 10 pasang foto dan kalimat, lalu penutup. Kaya animasi, terasa hidup, dan utamanya dibuka di HP.

## 2. Teknologi
- HTML, CSS, JavaScript biasa. Tanpa build step, tanpa backend, tanpa database.
- GSAP 3.12.5 + ScrollTrigger dari cdnjs.
- Google Fonts (judul bergaya tulisan tangan, isi serif yang mudah dibaca), dengan font cadangan.
- Harus jalan dengan membuka `index.html` langsung dan di hosting statis. Semua path relatif.

## 3. Struktur file
```
index.html
style.css
script.js
assets/foto/1.jpg ... 10.jpg
README.md
```

## 4. Alur halaman
1. **Hero** (satu layar penuh): teks besar "SELAMAT HARI IBU!", subjudul "Untuk perempuan yang menjadi semesta pertamaku", dan petunjuk "Geser ke bawah" yang bergerak.
2. **10 bagian pasangan**, masing-masing minimal satu layar penuh (`100svh`).
3. **Penutup**: "Terima kasih, Ibu. Aku sayang Ibu." disertai tombol "Ulangi dari awal" yang menggulir halus ke atas.

## 5. Tata letak
- Foto dan kalimat **selalu berdampingan, termasuk di HP** (lebar 360px). Jangan ditumpuk vertikal.
- Bagian ganjil: foto kiri, teks kanan. Bagian genap: teks kiri, foto kanan.
- Di HP, kolom foto sekitar 50% dan teks 50%, jarak dan padding kecil, ukuran huruf memakai `clamp()` (minimal 14px).
- Foto berbingkai ala polaroid, rasio 3:4, `object-fit: cover`.
- Di layar lebar, konten dibatasi sekitar 1000px dan berada di tengah.
- Warna hangat: krem, merah muda lembut, terakota.
- Tidak boleh ada scroll horizontal.

## 6. Animasi
- **Efek carousel saat scroll vertikal:** pasangan yang masuk bergeser dari samping, membesar sedikit, dan memudar masuk. Yang keluar mengecil dan memudar.
- **Wajib bolak-balik:** animasi mengikuti arah scroll (ScrollTrigger dengan `scrub`), berulang tanpa batas, tanpa perlu refresh. Jangan memakai `once: true`.
- Hero: huruf judul muncul satu per satu lalu bergoyang halus.
- Latar: hati dan kelopak bunga melayang (CSS/SVG, jumlah dibatasi agar ringan di HP).
- Foto: sedikit miring, mengambang pelan, dan ada efek parallax.
- Teks: muncul per kata.
- Warna latar berubah halus antar bagian.
- Indikator progres scroll di bagian atas.
- Animasikan hanya `transform` dan `opacity` untuk gerakan.
- Hormati `prefers-reduced-motion`: konten tetap tampil tanpa gerakan besar.

## 7. Konten (salin persis)
Simpan sebagai array di `script.js` atau langsung di HTML. Urutan tidak boleh diubah: metafora sains dan kutipan tokoh bergantian.

| No | Foto | Jenis | Kalimat | Keterangan di bawah kalimat |
|---|---|---|---|---|
| 1 | 1.jpg | Metafora | Seperti gravitasi, kasih Ibu tak terlihat, tapi selalu menjagaku tetap berpijak. | Gravitasi |
| 2 | 2.jpg | Kutipan | Ibu adalah sebutan untuk Tuhan di bibir dan hati anak-anak kecil. | William Makepeace Thackeray, Vanity Fair |
| 3 | 3.jpg | Metafora | Ibu itu seperti matahari: aku tumbuh karena hangatnya. | Matahari |
| 4 | 4.jpg | Kutipan | Lengan seorang ibu terbuat dari kelembutan; di dalamnya, anak-anak tidur dengan lelap. | Victor Hugo, Les Misérables |
| 5 | 5.jpg | Metafora | Ibu seperti atmosfer: sering tak kusadari, padahal ia yang melindungiku. | Atmosfer |
| 6 | 6.jpg | Kutipan | Kurasa hidupku dimulai saat aku terbangun dan mencintai wajah ibuku. | George Eliot, Daniel Deronda |
| 7 | 7.jpg | Metafora | Seperti akar, Ibu bekerja dalam diam agar aku bisa tumbuh tinggi. | Akar |
| 8 | 8.jpg | Kutipan | Ibuku cukup banyak direpotkan olehku, tapi kurasa ia menikmatinya. | Mark Twain |
| 9 | 9.jpg | Metafora | Seperti Bintang Utara, Ibu selalu menjadi penunjuk arahku untuk pulang. | Bintang Utara |
| 10 | 10.jpg | Kutipan | Segala diriku, atau yang kuharap bisa kucapai, kuberutang pada ibuku tercinta. | Dikaitkan dengan Abraham Lincoln |

## 8. Penanganan foto
- Pemilik hanya menaruh file `1.jpg` sampai `10.jpg` di `assets/foto/`, tanpa mengubah kode.
- Jika file belum ada atau gagal dimuat, tampilkan kotak placeholder bertuliskan nama file yang diharapkan.
- Foto tegak maupun mendatar harus tetap rapi.
<!-- - Gunakan `loading="lazy"` dan panggil `ScrollTrigger.refresh()` setelah gambar dimuat. -->

## 9. README
Jelaskan cara menaruh foto (nama harus huruf kecil `.jpg`; mengganti ekstensi saja tidak mengubah format HEIC/PNG), saran ukuran di bawah 500 KB per foto, cara membuka di HP, dan cara hosting di Netlify atau GitHub Pages.

## 10. Kriteria selesai
- [ ] 10 pasangan tampil berdampingan dan selang-seling di lebar 360px tanpa terpotong.
- [ ] Animasi tetap bekerja saat scroll naik-turun berkali-kali.
- [ ] Tombol "Ulangi dari awal" berfungsi.
- [ ] Placeholder muncul jika foto belum ada.
- [ ] Tidak ada error di console selain file foto yang belum tersedia.
- [ ] Lancar di browser HP.
