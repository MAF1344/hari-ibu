# Website Ucapan Selamat Hari Ibu

Website satu halaman berbahasa Indonesia dengan ucapan Hari Ibu, kaya animasi, dan dioptimalkan untuk dibuka di HP.

## Teknologi
- HTML, CSS, JavaScript biasa (tanpa build step, tanpa backend, tanpa database).
- GSAP 3.12.5 + ScrollTrigger dari cndjs.
- Google Fonts (Damion untuk judul, Libre Baskerville untuk isi), dengan font cadangan.
- Semua path relatif; jalan dengan membuka `index.html` langsung atau di hosting statis.

## Struktur file
```
index.html
style.css
script.js
assets/foto/1.jpg ... 10.jpg
README.md
```

## Cara menaruh foto
1. Siapkan 10 file foto bernama persis `1.jpg` sampai `10.jpg` (huruf kecil, ekstensi `.jpg`).
2. Taruh semua di folder `assets/foto/`.
3. Jangan mengubah kode; pemilik hanya menaruh file foto di sana.

**Penting:** Mengubah ekstensi saja (misalnya `.png` → `.jpg`) tidak mengubah format file asli. Jika aslinya HEIC atau PNG, ubah secara benar ke format JPG terlebih dahulu, lalu namai `1.jpg` … `10.jpg`.

Saran ukuran: di bawah 500 KB per foto agar lancar di HP.

Jika file belum ada atau gagal dimuat, akan tampil kotak placeholder bertuliskan nama file yang diharapkan.

## Cara membuka di HP
1. Buka `index.html` langsung di browser komputer, atau
2. Salin folder ke HP (misalnya lewat kabel/Google Drive), lalu buka `index.html` dengan browser HP, atau
3. Unggah ke hosting statis dan buka alamat situs dari HP.

## Hosting (Netlify atau GitHub Pages)

### Netlify (drag & drop)
1. Masuk ke [netlify.com](https://www.netlify.com).
2. Drag seluruh folder proyek ke area "Deploy".
3. Selesai; situs langsung online dengan path relatif yang sudah benar.

### GitHub Pages
1. Buat repositori baru di GitHub dan unggah file proyek.
2. Masuk ke Settings → Pages.
3. Pilih branch `main` (atau `master`) dan folder `/root`.
4. Simpan; situs akan tersedia di `https://<user>.github.io/<repo>/`.

## Kriteria selesai
- 10 pasangan tampil berdampingan dan selang-seling di lebar 360px tanpa terpotong.
- Animasi tetap bekerja saat scroll naik-turun berkali-kali.
- Tombol "Ulangi dari awal" berfungsi (menggulir halus ke atas).
- Placeholder muncul jika foto belum ada.
- Tidak ada error di console selain file foto yang belum tersedia.
- Lancar di browser HP.

## Lisensi
Dibuat untuk ucapan Hari Ibu. Bebas digunakan dan diubah.
