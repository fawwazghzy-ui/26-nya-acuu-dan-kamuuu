# 2026 NYA KITAA ♡

Album kenangan digital: dua belas bulan, banyak cerita.
Situs statis (HTML + CSS + JavaScript biasa) — tanpa build, tanpa dependensi.

## Struktur

```
index.html            halaman utama
css/style.css         tampilan (bingkai biru-pink, galeri, modal)
js/data.js            judul/tanggal/cerita foto (opsional)
js/script.js          logika halaman
fonts/                Oliver & Papernotes
assets/photos/<bulan>/  taruh foto 1.jpg, 2.jpg, ... di sini (januari … desember)
assets/music/our-song.mp3   taruh lagu di sini
assets/referensi-bingkai.png  acuan desain (tidak dipakai di halaman)
```

## Menambah foto (otomatis)

Upload foto ke folder bulannya, namai **berurutan: 1, 2, 3, ...**

```
assets/photos/januari/1.jpg
assets/photos/januari/2.jpg
assets/photos/februari/1.jpg
...
assets/photos/desember/1.jpg
```

Commit & push — foto langsung tampil, **tidak perlu edit kode**.

- Ekstensi boleh `jpg`, `jpeg`, `png`, `webp`.
- Nomor harus berurutan tanpa lompat (kalau `3` hilang, `4` dst tidak akan terbaca).
- Foto tampil sesuai rasio aslinya (tidak dipotong).
- Tips: kecilkan foto dulu (lebar ±1600 px, di bawah 500 KB) supaya situs cepat dibuka.

### Judul, tanggal, cerita (opsional)

Buka `js/data.js` dan isi sesuai nomor foto:

```js
januari: {
  1: { title: 'Hari yang menyenangkan', date: '12 Januari 2026', story: 'Cerita kecil...' },
},
```

## Menambah musik

Simpan file MP3 sebagai `assets/music/our-song.mp3`. Browser memblokir autoplay,
jadi musik baru berbunyi setelah tombol **Putar lagu kita** ditekan.

## Menjalankan lokal

Buka `index.html` di browser, atau pakai VS Code + Live Server.

## Online lewat GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → branch `main`, folder `/ (root)`.
Setiap commit ke `main` otomatis terbit di `https://<username>.github.io/<nama-repo>/`
(tunggu 1–2 menit, lalu hard refresh: Cmd/Ctrl + Shift + R).

> Jika repository dibuat **public**, semua foto bisa dilihat siapa saja. Untuk album pribadi,
> pakai repository private (Pages untuk repo private butuh paket GitHub berbayar).

## Lisensi font

- **Oliver** — gratis untuk penggunaan pribadi saja (lihat `fonts/OLIVER-LICENSE.txt`).
- **Papernotes** — periksa lisensi dari sumber unduhanmu sebelum penggunaan komersial.
