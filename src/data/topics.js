/**
 * 14 topik ujian CDMP Data Management Fundamentals.
 *
 * `weight`  : bobot ujian (%). Total seluruh topik HARUS 100. Simulator, roda kesiapan,
 *             dan prediksi skor semuanya membaca angka ini. Ubah di sini bila DAMA
 *             memperbarui bobot, lalu jalankan `npm run check`.
 * `chapter` : nomor bab di buku DAMA-DMBOK2, untuk latihan navigasi open-book.
 */
export const TOPICS = [
  { id: "dmp", chapter: 1, weight: 2, name: "Data Management Process", short: "DM Process" },
  { id: "bds", chapter: 14, weight: 2, name: "Big Data & Data Science", short: "Big Data" },
  { id: "eth", chapter: 2, weight: 2, name: "Data Ethics", short: "Ethics" },
  { id: "dg", chapter: 3, weight: 11, name: "Data Governance", short: "Governance" },
  { id: "arc", chapter: 4, weight: 6, name: "Data Architecture", short: "Architecture" },
  { id: "mod", chapter: 5, weight: 11, name: "Data Modeling and Design", short: "Modeling" },
  { id: "sto", chapter: 6, weight: 6, name: "Data Storage and Operations", short: "Storage & Ops" },
  { id: "sec", chapter: 7, weight: 6, name: "Data Security", short: "Security" },
  { id: "dii", chapter: 8, weight: 6, name: "Data Integration and Interoperability", short: "Integration" },
  { id: "doc", chapter: 9, weight: 6, name: "Document and Content Management", short: "Doc & Content" },
  { id: "rmd", chapter: 10, weight: 10, name: "Reference and Master Data", short: "Ref & Master" },
  { id: "dwb", chapter: 11, weight: 10, name: "Data Warehousing and Business Intelligence", short: "DW & BI" },
  { id: "met", chapter: 12, weight: 11, name: "Metadata Management", short: "Metadata" },
  { id: "dq", chapter: 13, weight: 11, name: "Data Quality", short: "Data Quality" },
];

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
