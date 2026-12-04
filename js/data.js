/* ==========================================================
   DATA KENANGAN — file ini OPSIONAL
   ----------------------------------------------------------
   FOTO OTOMATIS: upload foto, namai berurutan 1.jpg, 2.jpg, 3.jpg ... (tanpa lompat).
   Ekstensi boleh jpg / jpeg / png / webp.

     assets/photos/januari/1.jpg ... assets/photos/agustus/N.jpg   arsip bulanan (Jan–Jun, Agu)
     assets/photos/jadian/1.jpg ...                                 anniversary 4 Maret
     assets/photos/juli/1.jpg ...                                   ulang tahun Sanah 18 Juli
     assets/photos/september/sanah/1.jpg   dan  .../fawwaz/1.jpg    daily pap (Sep–Des, per pemilik)

   Judul / tanggal / waktu / lokasi / cerita (semua boleh dikosongkan), isi sesuai nomor foto:

     januari: { 1: { title: 'Judul', date: '12 Januari 2026', story: 'Cerita kecil...' } },
     'september/sanah': { 1: { date: '3 September 2026', time: '19.30', place: 'Palangkaraya', story: '...' } },

   Kuncinya: nama bulan huruf kecil, atau 'bulan/sanah' & 'bulan/fawwaz' untuk daily pap.
   ========================================================== */

const MEMORY_DATA = {
  januari: {}, februari: {}, maret: {}, april: {}, mei: {}, juni: {}, agustus: {},
  jadian: {},   /* foto 4 Maret 2026 */
  juli: {},     /* foto ulang tahun Sanah 18 Juli 2026 */
  'september/sanah': {}, 'september/fawwaz': {},
  'oktober/sanah': {},   'oktober/fawwaz': {},
  'november/sanah': {},  'november/fawwaz': {},
  'desember/sanah': {},  'desember/fawwaz': {}
};

/* Tanggal bawaan untuk foto halaman spesial (boleh diubah) */
const DEFAULT_DATES = { jadian: '4 Maret 2026', juli: '18 Juli 2026' };

/* Pesan ulang tahun (halaman Juli). Kosongkan = tampil petunjuk. Isi sendiri ya ♡ */
const BIRTHDAY_MESSAGE = 'Selamat ulangg tahunn ya sayangg yang ke 18, sesuai bangett dengan tanggal lahir kamuu hehehe, fawwaz senang bangettt bisa ngasih hari sesuatu ke kamu di hari yang spesial dan semoga kamu ngerasain apa yang fawwaz rasain juga yakk:) ';

/* Kalimat kecil di bawah nama bulan (boleh diubah) */
const MONTH_SUBTITLES = {
  januari: 'Awal dari banyak cerita yang akan kita simpan.',
  februari: 'Hal-hal kecil yang ternyata begitu berarti.',
  maret: 'Hari-hari manis yang ingin diulang lagi.',
  april: 'Cerita sederhana yang membuat hari berbeda.',
  mei: 'Lebih banyak tawa, lebih banyak cerita.',
  juni: 'Momen kecil yang ingin diputar kembali.',
  juli: 'Hari-hari hangat untuk dikenang.',
  agustus: 'Tentang waktu yang kita luangkan bersama.',
  september: 'Satu lagi bab yang penuh cerita.',
  oktober: 'Hal sederhana yang menjadi istimewa.',
  november: 'Sedikit lagi sebelum tahun berganti.',
  desember: 'Menutup tahun dengan banyak rasa syukur.'
};
