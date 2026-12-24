# Persiapan CDMP

Aplikasi latihan ujian **CDMP Data Management Fundamentals** berdasarkan DAMA-DMBOK2. Berjalan 100% di browser: tanpa backend, tanpa API key, tanpa database. Bahasa bisa diganti ID/EN.

## Isi

| Bagian | Isi |
|---|---|
| Kesiapan | Prediksi skor dan level, progres belajar, penguasaan 14 topik, urutan prioritas |
| Materi | 14 ringkasan dalam susunan Context Diagram, istilah penting, catatan pribadi |
| Latihan | 78 flashcard, kuis 5–10 soal per topik dengan pembahasan tiap opsi, ulang soal yang salah |
| Simulasi | 25, 50, atau 100 soal sesuai bobot ujian, timer 90 menit (atau 110 menit ESL), tandai soal, tinjau pembahasan |
| Cari | Pencarian instan di semua bab, lengkap dengan nomor bab buku |
| Pindahkan progres | Ekspor dan impor JSON antar perangkat |

## Menjalankan di komputer

Butuh [Node.js](https://nodejs.org) versi 22 atau lebih baru.

```bash
npm install
npm run dev      # buka alamat yang muncul di terminal
npm run check    # memeriksa bobot dan kelengkapan bank soal
npm run lint
npm run build    # hasil statis di folder dist/
```

## Online gratis lewat GitHub Pages

1. Buat akun di [github.com](https://github.com), lalu buat repositori baru, misalnya `cdmp-prep`. Pilih **Public** (Pages gratis untuk repositori publik) dan jangan centang opsi README.
2. Buka terminal di folder proyek ini dan jalankan (ganti `USERNAME`):

   ```bash
   git init
   git add .
   git commit -m "Aplikasi persiapan CDMP"
   git branch -M main
   git remote add origin https://github.com/USERNAME/cdmp-prep.git
   git push -u origin main
   ```

3. Di halaman repositori, buka **Settings → Pages**. Pada **Source**, pilih **GitHub Actions**.
4. Buka tab **Actions**, pilih **Deploy ke GitHub Pages**, lalu **Run workflow** (atau **Re-run jobs** bila proses pertama gagal karena langkah 3 belum dilakukan).
5. Setelah sekitar satu menit, aplikasi tersedia di `https://USERNAME.github.io/cdmp-prep/`.

Setiap `git push` ke `main` akan memperbarui situs secara otomatis. Nama repositori bebas, karena `vite.config.js` memakai path relatif.

> Mengunggah lewat tombol **Upload files** di situs GitHub juga bisa, tetapi folder tersembunyi `.github` sering terlewat. Bila itu terjadi, buat file `.github/workflows/deploy.yml` di situs GitHub dan tempel isinya.

## Alternatif: Vercel atau Cloudflare Pages

Lakukan langkah 1–2 di atas, lalu:

- **Vercel**: [vercel.com/new](https://vercel.com/new) → pilih repositori → **Deploy**. Vite dikenali otomatis.
- **Cloudflare Pages**: Dashboard → Workers & Pages → Create → Pages → hubungkan Git. Build command `npm run build`, output directory `dist`.

## Struktur folder

```
cdmp-prep/
├── .github/workflows/deploy.yml   deploy otomatis ke GitHub Pages
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── public/favicon.svg
├── scripts/validate-content.mjs   pemeriksa bank soal
└── src/
    ├── main.jsx                   titik masuk
    ├── App.jsx                    pemilihan halaman, penutup simulasi otomatis
    ├── index.css                  palet terang/gelap, Tailwind
    ├── context/AppContext.jsx     seluruh state dan aksi
    ├── lib/
    │   ├── exam.js                alokasi bobot, penyusunan soal
    │   ├── scoring.js             penguasaan, prediksi, level
    │   ├── storage.js             localStorage, ekspor/impor
    │   ├── search.js              indeks pencarian
    │   ├── router.js  format.js  useNow.js  useKeys.js
    ├── components/
    │   ├── Layout.jsx             sidebar, bottom navigation
    │   ├── ExamWheel.jsx          roda kesiapan (SVG)
    │   ├── TopicBars.jsx  LevelScale.jsx  OptionList.jsx  ui.jsx
    ├── pages/
    │   ├── Dashboard.jsx  Study.jsx  Topic.jsx  Practice.jsx
    │   ├── Quiz.jsx  Flashcards.jsx  Search.jsx  Backup.jsx
    │   └── MockSetup.jsx  Exam.jsx  Result.jsx
    └── data/
        ├── topics.js              14 topik, bobot, nomor bab
        ├── contextDiagrams.js     ringkasan tiap topik
        ├── flashcards.js
        └── questions/             bank soal per kelompok topik
```

## Menambah soal

Tambahkan objek ke file di `src/data/questions/`, lalu jalankan `npm run check`:

```js
{ id: "dq-15", topic: "dq", kind: "case",        // def | case | ctx
  q: ["Soal bahasa Indonesia?", "Question in English?"],
  o: [
    [["Opsi benar", "Correct option"], "Alasan benar.", "Why it is right."],   // opsi pertama = kunci
    ["Istilah Inggris", "Alasan salah.", "Why it is wrong."],
    ["Istilah Inggris 2", "Alasan salah.", "Why it is wrong."],
    ["Istilah Inggris 3", "Alasan salah.", "Why it is wrong."],
  ] },
```

Urutan A–D diacak saat ditampilkan, jadi kunci di posisi pertama tidak terlihat oleh pengguna.

## Cara angka dihitung

- **Penguasaan topik** = (benar + 0,5) / (dikerjakan + 2), memakai jawaban terakhir tiap soal. Penghalusan ini mencegah dua jawaban benar langsung terbaca 100%.
- **Prediksi skor** = jumlah bobot × penguasaan. Topik yang belum diuji dihitung 25%, setara menebak. Muncul setelah 20 soal berbeda.
- **Progres belajar** = 40% materi berstatus Dikuasai + 40% soal pernah dikerjakan + 20% flashcard hafal.

Prediksi cenderung terlalu tinggi bila Anda sudah hafal soal di bank ini.

## Bobot topik

Governance, Modeling, Metadata, Data Quality 11%. Reference & Master, DW & BI 10%. Architecture, Storage, Security, Integration, Document & Content 6%. Process, Big Data, Ethics 2%. Total 100%. Bila DAMA memperbarui bobot, ubah `src/data/topics.js`.

---

Aplikasi belajar tidak resmi, tidak berafiliasi dengan DAMA International. Soal dan ringkasan ditulis untuk latihan dan bukan soal ujian asli. Rujukan utama tetap DAMA-DMBOK2 Revised Edition.
