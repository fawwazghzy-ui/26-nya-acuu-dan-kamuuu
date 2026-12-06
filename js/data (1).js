/* ==========================================================
   DATA KENANGAN — tinggal isi di antara tanda `  `
   ----------------------------------------------------------
   Tiap baris = satu foto (angka di depan = nomor foto: 1 = 1.jpg, 2 = 2.jpg, dst).
   Semua isian BOLEH DIKOSONGKAN — foto tetap tampil.

     title : judul di bawah foto
     date  : tanggal, mis. 12 Januari 2026
     time  : jam (cocok untuk daily pap), mis. 19.30
     place : lokasi
     story : cerita (boleh beberapa baris, boleh pakai tanda petik ' apa saja)

   Contoh isi:
     1: { title: `Makan bareng`, date: `12 Januari 2026`, time: ``, place: `Jogja`, story: `Hari itu kita
     makan sampai lupa waktu.` },

   PENTING: jangan hapus tanda ` (backtick), koma di akhir baris, dan kurung kurawal { }.
   ========================================================== */

const MEMORY_DATA = {

  /* JANUARI */
  januari: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `kitaa mam dimsyumm gess` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `foto angkatann ceritanya nihh` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `mamm gaesss` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `high school love story anjayy wkwkwwk` },
    5: { title: ``, date: ``, time: ``, place: ``, story: `anak cafe banget nihh` },
  },

  /* FEBRUARI */
  februari: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `ceritanya lagi ngerjain remed fisika nya bu nikmahh` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `wowww kita abis disiram pemadamm` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `ini beporr nyaa` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `solaria sama chikuro dulu ya, soalnya kita lagi laparrr` },
  },

  /* MARET */
  maret: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `inih abis nonton film tunggu aku sukses nantii` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `gacoan kamiii menunggu muuu` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `lagi dijalan terus ada yang minta foto` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `kfc abis ujiannn` },
  },

  /* APRIL */
  april: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `kitaa lagi tes kesehatann nihh` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `kwetiau nya siap kamii lahappp` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `gacoannn lageeee` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `iniii ceritanya lagi nemenin fawwaz belajar yaa, oya ini beneran belajar bukan gimik doangg` },
  },

  /* MEI */
  mei: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `iniii lagii nungguin lele yang menggoda itu ya` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `Officialy LULUSSSS` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `diterima atau enggak yaa?` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `DITERIMAA YEAYY` },
    5: { title: ``, date: ``, time: ``, place: ``, story: `iniii kitaa sebelum acaraaa` },
    6: { title: ``, date: ``, time: ``, place: ``, story: `Solariaaaa` },
  },

  /* JUNI */
  juni: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `Nama depanmu, nama belakangku, jadi namaa toko rotiii` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `liatt sinii sayangg` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `gayaaa duluu donggg` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `cakeppp cakepppp` },
  },

  /* AGUSTUS */
  agustus: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `gemes dehhhh` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `dadah bundaaaa, sampai jumpa di lain waktu yaaa ` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `Mankota terimakasihh banyak yaa sudah menjadi tempat kami membuat banyakk ceritaaa, doain kamii suksess suksess semuaaa heheehe` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `cekrekkk cekrekkk` },
    5: { title: ``, date: ``, time: ``, place: ``, story: `lucuuu banget deehh` },
    6: { title: ``, date: ``, time: ``, place: ``, story: `narsiss bangett kitaa` },
    7: { title: ``, date: ``, time: ``, place: ``, story: `huhuhu disini sanah antar fawwaz ke bandara karena harus berangkat ke jogja dan ldr an` },
  },

  /* ANNIVERSARY 4 MARET 2026 (kalau tanggal dikosongkan otomatis: 4 Maret 2026) */
  jadian: {
  },

  /* ULANG TAHUN SANAH 18 JULI 2026 (kalau tanggal dikosongkan otomatis: 18 Juli 2026) */
  juli: {
    1: { title: ``, date: ``, time: ``, place: ``, story: `yeayy ini foto kitaa pas merayakan hari jadinyaa sanahhh` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `iniii sanahhh cantikk bangett` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `selfiee sayanggg` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `iniii diaa kuee nyaaa, bagus kannn` },
    5: { title: ``, date: ``, time: ``, place: ``, story: `inii kitaa pas mau melahap kuee nyaaa` },
    6: { title: ``, date: ``, time: ``, place: ``, story: `pretty sanahhh muachhh` },
    7: { title: ``, date: ``, time: ``, place: ``, story: `lucuuu bangettt itu ada scrapframee` },
    8: { title: ``, date: ``, time: ``, place: ``, story: `ini diaaa bintang nyaaa` },
    9: { title: ``, date: ``, time: ``, place: ``, story: `iniiii jugaaaa` },
    10: { title: ``, date: ``, time: ``, place: ``, story: `marugameee` },
  },

  /* SEPTEMBER — DAILY PAP SANAH */
  'september/sanah': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `sanahh dengann almett barunyaa` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `sanahhh lagii ospek gaess` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `sanahhh mo berangkat kuliah tapi di palangkaraya masih dilanda kabut asapp jadi dianjurkan menggunakan masker` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `ini sanahhh mo jalan jalan dulu gaesss` },
  },

  /* SEPTEMBER — DAILY PAP FAWWAZ */
  'september/fawwaz': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz subuuh subuh dah mo berangkat ospek di kampus nyaa` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz berangkat kampus duluu yaaa` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `batikann karna batik adalah budaya kitaaa` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz dengan matahari jogja nyaa` },
  },

  /* OKTOBER — DAILY PAP SANAH */
  'oktober/sanah': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `sanahh mo berangkat ngampus dengan seragam barunyaa` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `sanahhh udahhh sampee kampuss` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `ini sanahh lagi kerja kelompokkk gaess` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `masihhh asappp jadi harus pakai masker yaa` },
  },

  /* OKTOBER — DAILY PAP FAWWAZ */
  'oktober/fawwaz': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `bentar dulu yaaa, abang lagi siaran` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `ini geser sebentar healing konserran sama bayuu` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `nah ini sedang meliput demo yang ada di jogja ceritanya` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `wahhh kisah 3142 mdpl nihh` },
  },

  /* NOVEMBER — DAILY PAP SANAH */
  'november/sanah': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `sanahhh dengan baju batik umpr nyaa` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `cantikkk bangett dehhh` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `inii dia sanahhh dengan pdh fakultas nya` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `sanahh bersama bestie bestie nyaaa` },
  },

  /* NOVEMBER — DAILY PAP FAWWAZ */
  'november/fawwaz': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz berangkat kampus dulu yaaa` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz outpit check duluuu` },
    3: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz dengan seragam teknik barunya yang suangarr wkwkw` },
    4: { title: ``, date: ``, time: ``, place: ``, story: `outpit check mo ngampusss` },
  },

  /* DESEMBER — DAILY PAP SANAH */
  'desember/sanah': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `ibuu pns ini gaesss` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `sanahh habis apel pagi di kantor gubernur ` },
  },

  /* DESEMBER — DAILY PAP FAWWAZ */
  'desember/fawwaz': {
    1: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz belii sepatuu vans baruuuu` },
    2: { title: ``, date: ``, time: ``, place: ``, story: `fawwaz berangkat dulu yaaa` },
  }
};

/* Tanggal bawaan untuk foto halaman spesial (dipakai kalau date dikosongkan) */
const DEFAULT_DATES = { jadian: '4 Maret 2026', juli: '18 Juli 2026' };

/* Pesan ulang tahun (halaman Juli). Kosongkan = tampil petunjuk. Isi sendiri ya ♡ */
const BIRTHDAY_MESSAGE = 'Selamat ulangg tahunn ya sayangg yang ke 18, sesuai bangett dengan tanggal lahir kamuu hehehe, fawwaz senang bangettt bisa ngasih hari sesuatu ke kamu di hari yang spesial dan semoga kamu ngerasain apa yang fawwaz rasain juga yakk:) ';

/* Kalimat kecil di bawah nama bulan (boleh diubah) */
const MONTH_SUBTITLES = {
  januari: 'Mengawali tahun 2026 ini, Kita ngapainn aja sihh?.',
  februari: 'WOWW Februarii, katanyaaa ini bulan yang romantis yak.',
  maret: 'Berlebarann bersamaa Sanahhh.',
  april: 'Ini ceritanya Sanah nemeninn masa masa Fawwaz sebelum sebelum dapat kuliahnya.',
  mei: 'Wah udah sampeee diakhir cerita bersama madrasah tercinta.',
  juni: 'Menikmati masa mudaa ceritanya.',
  juli: 'WOWWW Ada yang udahhh gedeee nichh.',
  agustus: 'Mengabadikann kenangannn duluuu.',
  september: 'Kali ini sedikit berbedaa.',
  oktober: 'Kesibukan kita akhir akhir inii.',
  november: 'Pamer dengan seragam kampus nya masing masing.',
  desember: 'Samppeee jugaa di penghujungg tahunn inii.'
};
