# RangkaiKasih: susun buket bunga 3D

Website untuk menyusun buket bunga sendiri dalam 3D. Pilih dari 30 jenis bunga, atur jumlah dan warnanya, pilih warna kertas pembungkus dan pita, lalu putar buketnya dari segala arah.

## Fitur

- 30 jenis bunga 3D yang dibentuk dengan kode (Three.js), dengan animasi mekar
- Ukuran buket menyesuaikan jumlah bunga
- Warna bunga, kertas, dan pita bebas dipilih
- Tema Senja Rosé dan mode malam dengan kunang-kunang
- Simpan buket sebagai gambar
- Fitur tersembunyi: kartu ucapan dan link + QR code untuk berbagi buket
  (aktifkan lewat `FEATURES` di `app.js`, atau buka halaman dengan `#fitur`)

## Menjalankan di komputer

Tidak perlu build. Jalankan server statis di folder ini, misalnya:

```
python3 -m http.server 8000
```

lalu buka http://localhost:8000.

## Teknologi

HTML, CSS, JavaScript, [Three.js](https://threejs.org) r170 (MIT) dan
[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), keduanya disertakan di folder `vendor/`.
