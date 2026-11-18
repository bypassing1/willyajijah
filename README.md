# Undangan Digital: Panduan Singkat

## 1. Ganti data
Buka `index.html`, cari bagian `const CONFIG = {...}`. Semua nama, tanggal, acara, rekening, dan pengaturan lain ada di situ.
Ganti juga teks `<title>` dan `og:` di bagian atas file supaya preview di WhatsApp sesuai.

## 2. Ganti foto (folder `images/`)
Timpa file dengan nama yang sama. Foto berwarna tidak masalah, karena otomatis ditampilkan hitam-putih seperti referensi.
- `bg-1.jpg` s/d `bg-5.jpg`: foto latar penuh layar yang berganti saat di-scroll (portrait, sekitar 900×1600)
- `couple.jpg`: foto berdua di cover (bingkai lengkung)
- `groom.jpg`, `bride.jpg`: foto masing-masing mempelai (portrait)
- `gallery-1.jpg` s/d `gallery-6.jpg`: galeri (foto 1 dan 4 tampil lebar/landscape)
- `og.jpg`: gambar preview WhatsApp, ukuran **1200×630**

Kecilkan dulu ukuran foto (lebar maksimal ±1200px, di bawah 300 KB) lewat squoosh.app atau tinypng.com supaya undangan cepat terbuka.

## 3. Musik
`music.mp3` saat ini berisi musik piano instrumental buatan sendiri (bebas dipakai).
Untuk menggantinya, timpa `music.mp3` dengan lagu pilihanmu. Ukurannya sebaiknya di bawah 3 MB (bitrate 96–128 kbps).
Musik mulai diputar saat tamu menekan "Buka Undangan", dan bisa dijeda lewat tombol piringan di menu bawah.

## 4. RSVP ke Google Sheets (opsional)
Ikuti petunjuk di `apps-script.gs`, lalu tempel URL-nya ke `rsvpEndpoint`.
Kalau dibiarkan kosong, RSVP hanya tersimpan di browser masing-masing tamu (mode demo).

## 5. Upload ke Vercel
1. Buat akun di vercel.com (login dengan GitHub paling mudah).
2. Upload folder ini ke repository GitHub baru, lalu klik **Add New > Project** di Vercel dan import repository tersebut.
   Atau tanpa GitHub: install Vercel CLI (`npm i -g vercel`), lalu jalankan `vercel --prod` di folder ini.
3. Ganti nama project di **Settings > General** supaya URL-nya rapi, misalnya `willyajijah.vercel.app`.
4. Perbarui URL `og:image` di `index.html` sesuai domain final, lalu deploy ulang.

## 6. Kirim ke tamu
Tambahkan nama tamu di akhir link:
```
https://willyajijah.vercel.app/?to=Budi+Santoso
```
Spasi ditulis `+`. Kalau ada gelar, contohnya: `?to=Dr.+Budi+Santoso`.

Tips: kalau preview WhatsApp belum muncul atau masih versi lama, coba kirim link dengan tambahan `&v=2` di belakangnya.
