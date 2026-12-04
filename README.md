# 2026 NYA KITAA ♡

Buku cerita digital interaktif (slide): dua belas bulan, banyak cerita.
Situs statis (HTML + CSS + JavaScript biasa) — tanpa build, tanpa dependensi. Siap dijalankan lokal & GitHub Pages.

## Alur halaman

Pembuka → Our Special Song → Januari → Februari → **Anniversary 4 Maret** → Maret → April → Mei → Juni →
**Ulang Tahun Sanah 18 Juli** → Agustus → **LDR 21 Agustus** → September–Desember (**Daily Pap**: album SANAH ♡ & FAWWAZ ♡) → Penutup.

Navigasi: tombol Sebelumnya/Berikutnya, panah keyboard, geser di HP, atau pilih bulan di bagian atas.

## Struktur

```
index.html              halaman utama
css/style.css           tampilan (bingkai biru-pink, ornamen, slide)
js/data.js              judul/tanggal/waktu/lokasi/cerita foto + pesan ulang tahun (opsional)
js/script.js            logika slide & animasi
fonts/                  Oliver & Papernotes
assets/music/our-song.mp3
assets/photos/<bulan>/N.jpg                 Jan–Jun & Agustus (arsip bulanan)
assets/photos/jadian/N.jpg                  foto Anniversary 4 Maret
assets/photos/juli/N.jpg                    foto ulang tahun Sanah 18 Juli
assets/photos/<bulan>/sanah/N.jpg           Daily Pap SANAH   (september … desember)
assets/photos/<bulan>/fawwaz/N.jpg          Daily Pap FAWWAZ  (september … desember)
```

## Menambah foto (otomatis)

Upload foto ke folder yang sesuai, namai **berurutan: 1, 2, 3, ...** lalu commit & push — langsung tampil.

- Ekstensi boleh `jpg`, `jpeg`, `png`, `webp`. Nomor harus berurutan tanpa lompat.
- Tips: kecilkan foto dulu (lebar ±1600 px, di bawah 500 KB).
- Foto tampil sesuai rasio aslinya (tidak dipotong).

### Judul, tanggal, waktu, lokasi, cerita (opsional)

Buka `js/data.js`, isi sesuai nomor foto:

```js
januari: { 1: { title: 'Hari yang menyenangkan', date: '12 Januari 2026', story: 'Cerita kecil...' } },
'september/sanah': { 1: { date: '3 September 2026', time: '19.30', place: 'Palangkaraya', story: '...' } },
```

Pesan ulang tahun (halaman Juli): isi `BIRTHDAY_MESSAGE` di `js/data.js`.

## Catatan: foto Sep–Nov belum dipilah

Foto September, Oktober, November ada di `assets/photos/<bulan>/_belum-dipilah/`. Pindahkan ke folder
`sanah/` atau `fawwaz/` bulan itu (namai 1.jpg, 2.jpg, ...) supaya album tidak tercampur. Desember sudah terpilah.

## Musik

`assets/music/our-song.mp3`. Browser memblokir autoplay, jadi lagu baru berbunyi setelah tombol Play ditekan.
Satu pemutar dipakai bersama (tombol di pojok & halaman Our Special Song); lagu tetap jalan antarhalaman.

## Menjalankan lokal

Buka `index.html` di browser, atau pakai VS Code + Live Server.

## Online lewat GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → branch `main`, folder `/ (root)`.
Terbit di `https://<username>.github.io/<nama-repo>/` (tunggu 1–2 menit, lalu hard refresh).

> Repository **public** = semua foto bisa dilihat siapa saja. Untuk album pribadi, pakai repository private.

## Lisensi font

- **Oliver** — gratis untuk penggunaan pribadi saja (lihat `fonts/OLIVER-LICENSE.txt`).
- **Papernotes** — periksa lisensi dari sumber unduhanmu sebelum penggunaan komersial.
