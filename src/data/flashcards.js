/**
 * Flashcard sekaligus glosarium untuk Instant Search.
 * [id, topic, sisi depan, belakang (ID), belakang (EN)]
 * Kartu "A vs. B" melatih pasangan istilah yang sering tertukar di ujian.
 */
const RAW = [
  ["dmp-asset", "dmp", "Data as an asset", "Sumber daya ekonomi yang bernilai, tetapi tidak berwujud, tidak habis dipakai, dan bisa dipakai banyak pihak sekaligus.", "An economic resource with value, yet intangible, not consumed by use, and usable by many at once."],
  ["dmp-lifecycle", "dmp", "Data lifecycle", "Plan → Design & Enable → Create/Obtain → Store/Maintain → Use → Enhance → Dispose.", "Plan → Design & Enable → Create/Obtain → Store/Maintain → Use → Enhance → Dispose."],
  ["dmp-dmma", "dmp", "DMMA levels 0–5", "0 No capability, 1 Initial/Ad hoc, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimized.", "0 No capability, 1 Initial/Ad hoc, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimized."],
  ["dmp-phases", "dmp", "Context Diagram: P, D, O, C", "Kategori aktivitas: Plan, Develop, Operate, Control.", "Activity categories: Plan, Develop, Operate, Control."],
  ["dmp-pyramid", "dmp", "DMBOK Pyramid (Aiken)", "Empat fase membangun kapabilitas data, dari storage, modeling, dan security sampai analytics lanjutan di puncak.", "Four phases of building data capability, from storage, modeling and security up to advanced analytics at the top."],

  ["bds-lake", "bds", "Data lake vs. Data swamp", "Data lake: tempat data besar beragam bentuk dimuat apa adanya. Tanpa Metadata dan governance, ia menjadi data swamp.", "Data lake: a place to load large, varied data as is. Without Metadata and governance it becomes a data swamp."],
  ["bds-analytics", "bds", "Descriptive vs. Predictive vs. Prescriptive", "Apa yang terjadi (hindsight), apa yang mungkin terjadi (insight), apa yang sebaiknya dilakukan (foresight).", "What happened (hindsight), what may happen (insight), what we should do (foresight)."],
  ["bds-viscosity", "bds", "Viscosity vs. Volatility", "Viscosity: seberapa sulit data dipakai atau diintegrasikan. Volatility: seberapa sering berubah dan berapa lama berguna.", "Viscosity: how hard data is to use or integrate. Volatility: how often it changes and how long it stays useful."],
  ["bds-mpp", "bds", "MPP shared-nothing", "Data dan beban query dibagi ke banyak node yang masing-masing punya prosesor, memori, dan disk sendiri.", "Data and query load are spread over many nodes, each with its own processor, memory and disk."],

  ["eth-ethics", "eth", "Data handling ethics", "Memperoleh, menyimpan, mengelola, memakai, dan memusnahkan data selaras dengan prinsip etika.", "Procuring, storing, managing, using and disposing of data in line with ethical principles."],
  ["eth-belmont", "eth", "Belmont principles", "Respect for Persons, Beneficence, Justice.", "Respect for Persons, Beneficence, Justice."],
  ["eth-minimization", "eth", "Data minimization vs. Purpose limitation", "Minimization: kumpulkan hanya data yang perlu. Purpose limitation: pakai hanya untuk tujuan yang disampaikan.", "Minimization: collect only what is needed. Purpose limitation: use it only for the stated purpose."],
  ["eth-redaction", "eth", "Obfuscation / Redaction", "Membuat informasi anonim atau menghapus bagian sensitif. Risikonya, agregasi data dapat membuka kembali identitas.", "Making information anonymous or removing sensitive parts. The risk: aggregation may re-identify people."],

  ["dg-steward-owner", "dg", "Data Steward vs. Data Owner", "Steward: akuntabel mengelola data demi kepentingan organisasi. Owner: business data steward dengan wewenang menyetujui keputusan di domainnya.", "Steward: accountable for managing data on the organization's behalf. Owner: a business data steward with approval authority in the domain."],
  ["dg-stewards", "dg", "Business vs. Technical Data Steward", "Business: ahli bisnis yang mendefinisikan dan mengontrol data. Technical: profesional TI di bidang seperti integrasi, database, atau BI.", "Business: a business expert who defines and controls data. Technical: an IT professional in areas such as integration, databases or BI."],
  ["dg-models", "dg", "Centralized vs. Replicated vs. Federated", "Satu organisasi DG untuk semua; model yang sama diadopsi tiap unit; satu DG mengoordinasikan banyak unit.", "One DG organization for all; each unit adopts the same model; one DG organization coordinates many units."],
  ["dg-bodies", "dg", "Steering Committee vs. DGC vs. DGO", "Otoritas tertinggi dan pendanaan; pengelola inisiatif, isu, dan eskalasi; pengelola definisi dan standar sehari-hari.", "Highest authority and funding; manages initiatives, issues and escalations; runs day-to-day definitions and standards."],
  ["dg-policy", "dg", "Principle vs. Policy vs. Standard vs. Procedure", "Nilai panduan; aturan apa yang wajib; ukuran untuk menilai kepatuhan; langkah cara melakukannya.", "A guiding value; what is required; the benchmark for compliance; the steps for doing it."],
  ["dg-valuation", "dg", "Data asset valuation", "Memahami dan menghitung nilai ekonomi data, misalnya biaya penggantian, nilai pasar, atau biaya risiko.", "Understanding and calculating data's economic value, for example replacement cost, market value or risk cost."],
  ["dg-itgov", "dg", "Data Governance vs. IT Governance", "DG: pengelolaan aset data. IT Governance: keputusan investasi, portofolio aplikasi, dan proyek TI.", "DG: management of data assets. IT Governance: decisions on IT investment, application portfolio and projects."],

  ["arc-edm", "arc", "Enterprise Data Model (EDM)", "Model data konseptual atau logis tingkat enterprise yang memberi pandangan bersama atas data organisasi.", "An enterprise-level conceptual or logical data model that gives a common view of the organization's data."],
  ["arc-flow", "arc", "Data flow design", "Kebutuhan dan blueprint penyimpanan serta pemrosesan lintas database, aplikasi, platform, dan jaringan.", "Requirements and blueprint for storage and processing across databases, applications, platforms and networks."],
  ["arc-zachman", "arc", "Zachman Framework", "Ontologi 6x6: What, How, Where, Who, When, Why dari perspektif executive sampai enterprise.", "A 6x6 ontology: What, How, Where, Who, When, Why, seen from executive to enterprise perspectives."],
  ["arc-value", "arc", "Data value chain", "Menunjukkan bagaimana data dibuat dan dipakai sepanjang proses bisnis.", "Shows how data is created and used along business processes."],

  ["mod-levels", "mod", "Conceptual vs. Logical vs. Physical model", "Konsep dan ruang lingkup; kebutuhan rinci bebas teknologi; solusi teknis untuk DBMS tertentu.", "Concepts and scope; detailed technology-free requirements; the technical solution for a specific DBMS."],
  ["mod-3nf-star", "mod", "3NF vs. Star schema", "3NF menekan redundansi untuk integritas transaksi. Star schema mendenormalisasi dimensi agar query analitik cepat.", "3NF reduces redundancy for transactional integrity. A star schema denormalizes dimensions for fast analytical queries."],
  ["mod-nf", "mod", "1NF, 2NF, 3NF", "Atribut atomik dengan PK valid; bergantung pada seluruh kunci; hanya bergantung pada kunci.", "Atomic attributes with a valid PK; dependent on the whole key; dependent on nothing but the key."],
  ["mod-keys", "mod", "Surrogate key vs. Natural key", "Surrogate: angka buatan sistem tanpa makna bisnis. Natural/business key: identifier yang dikenal bisnis, misalnya NIK.", "Surrogate: a system-generated number without business meaning. Natural/business key: an identifier the business knows, such as a national ID."],
  ["mod-scd", "mod", "SCD Type 1 / 2 / 3", "Overwrite; New row; New column.", "Overwrite; New row; New column."],
  ["mod-factdim", "mod", "Fact vs. Dimension", "Fact: ukuran numerik dari proses bisnis. Dimension: konteks deskriptif untuk menyaring dan mengelompokkan.", "Fact: numeric measures of a business process. Dimension: descriptive context for filtering and grouping."],
  ["mod-vault", "mod", "Hub, Link, Satellite", "Struktur Data Vault: business key; relasi antar hub; atribut deskriptif beserta histori.", "Data Vault structures: business key; relationship between hubs; descriptive attributes with history."],
  ["mod-snow", "mod", "Star vs. Snowflake", "Snowflake menormalkan dimensi menjadi beberapa tabel; star menyimpannya dalam satu tabel per dimensi.", "A snowflake normalizes dimensions into several tables; a star keeps one table per dimension."],

  ["sto-acid", "sto", "ACID vs. BASE", "ACID: Atomicity, Consistency, Isolation, Durability. BASE: Basically Available, Soft state, Eventual consistency.", "ACID: Atomicity, Consistency, Isolation, Durability. BASE: Basically Available, Soft state, Eventual consistency."],
  ["sto-rto", "sto", "RTO vs. RPO", "RTO: batas waktu pemulihan. RPO: batas kehilangan data yang dapat diterima.", "RTO: time limit for recovery. RPO: limit of acceptable data loss."],
  ["sto-mirror", "sto", "Mirroring vs. Log shipping", "Mirroring memperbarui replika segera; log shipping menerapkan salinan log secara berkala.", "Mirroring updates the replica at once; log shipping applies log copies at intervals."],
  ["sto-shard", "sto", "Sharding", "Memecah database menjadi bagian-bagian yang dapat diperbarui dan direplikasi secara terpisah.", "Splitting a database into pieces that can be updated and replicated independently."],
  ["sto-sla", "sto", "SLA vs. OLA", "SLA: komitmen layanan kepada pelanggan. OLA: kesepakatan operasional antar tim internal yang mendukung SLA.", "SLA: service commitment to customers. OLA: operational agreement between internal teams that supports the SLA."],

  ["sec-authn", "sec", "Authentication vs. Authorization", "Memastikan siapa pengguna itu; menentukan apa yang boleh ia akses.", "Confirming who the user is; deciding what the user may access."],
  ["sec-mask", "sec", "Persistent vs. Dynamic masking", "Persistent mengubah data secara permanen; dynamic hanya mengubah yang ditampilkan.", "Persistent alters data permanently; dynamic changes only what is displayed."],
  ["sec-conf", "sec", "Confidential vs. Regulated data", "Confidentiality berasal dari dalam organisasi (need to know); regulated dipaksakan dari luar oleh hukum atau kontrak.", "Confidentiality originates inside the organization (need to know); regulation is imposed from outside by law or contract."],
  ["sec-risk", "sec", "Vulnerability vs. Threat vs. Risk", "Kelemahan; potensi serangan; kemungkinan kerugian beserta dampaknya.", "A weakness; a potential attack; the likelihood of loss with its impact."],
  ["sec-keys", "sec", "Private-key vs. Public-key encryption", "Satu kunci dipakai bersama; pasangan kunci: enkripsi dengan public key, dekripsi dengan private key.", "One shared key; a key pair: encrypt with the public key, decrypt with the private key."],

  ["dii-etl", "dii", "ETL vs. ELT", "Transformasi sebelum load; transformasi di sistem target setelah load.", "Transform before loading; transform inside the target after loading."],
  ["dii-models", "dii", "Point-to-point vs. Hub-and-spoke vs. Pub-sub", "Koneksi langsung antar sistem; semua lewat hub; penyedia mempublikasikan dan pelanggan menerima.", "Direct system links; everything through a hub; providers publish and subscribers receive."],
  ["dii-cdc", "dii", "Change Data Capture (CDC)", "Mendeteksi dan mengirim hanya data yang berubah.", "Detects and sends only data that changed."],
  ["dii-esb", "dii", "Enterprise Service Bus (ESB)", "Perantara yang meneruskan pesan antar sistem sehingga keterikatannya longgar.", "An intermediary that passes messages between systems, keeping them loosely coupled."],
  ["dii-interop", "dii", "Integration vs. Interoperability", "Integration: mengonsolidasikan data ke bentuk konsisten. Interoperability: kemampuan beberapa sistem untuk berkomunikasi.", "Integration: consolidating data into consistent forms. Interoperability: the ability of multiple systems to communicate."],
  ["dii-virtual", "dii", "Data virtualization", "Menyajikan data dari banyak sumber sebagai satu database virtual tanpa menyalinnya.", "Presents data from many sources as one virtual database without copying it."],

  ["doc-record", "doc", "Document vs. Record", "Dokumen berisi instruksi atau informasi. Record adalah bukti bahwa tindakan dilakukan atau keputusan diambil.", "Documents carry instructions or information. Records are evidence that actions were taken or decisions made."],
  ["doc-garp", "doc", "GARP (8 principles)", "Accountability, Integrity, Protection, Compliance, Availability, Retention, Disposition, Transparency.", "Accountability, Integrity, Protection, Compliance, Availability, Retention, Disposition, Transparency."],
  ["doc-edisc", "doc", "E-discovery", "Menemukan informasi elektronik yang mungkin relevan sebagai bukti dalam perkara hukum.", "Finding electronic information that may serve as evidence in a legal action."],
  ["doc-tax", "doc", "Taxonomy vs. Thesaurus vs. Ontology", "Klasifikasi istilah; istilah beserta sinonim dan hubungannya; konsep beserta properti dan relasinya.", "Classification of terms; terms with synonyms and relationships; concepts with properties and relationships."],
  ["doc-retention", "doc", "Retention vs. Disposition", "Berapa lama informasi disimpan; bagaimana ia dimusnahkan atau dipindahkan setelahnya.", "How long information is kept; how it is destroyed or transferred afterwards."],

  ["rmd-ref-master", "rmd", "Master Data vs. Reference Data", "Master: data tentang entitas bisnis (pelanggan, produk). Reference: data untuk mengklasifikasi data lain (kode, status).", "Master: data about business entities (customers, products). Reference: data used to classify other data (codes, statuses)."],
  ["rmd-falsepos", "rmd", "False positive vs. False negative", "Dua entitas berbeda dianggap sama; satu entitas dianggap berbeda.", "Two different entities treated as one; one entity treated as different ones."],
  ["rmd-hubs", "rmd", "Registry vs. Transaction hub vs. Consolidated", "Index ke sumber; hub sebagai system of record; repository gabungan yang tetap dikelola di sumber.", "An index into sources; the hub as system of record; a combined repository still managed at source."],
  ["rmd-sor", "rmd", "System of Record vs. System of Reference", "Tempat data dibuat dan dipelihara; tempat konsumen memperoleh data andal.", "Where data is created and maintained; where consumers obtain reliable data."],
  ["rmd-match", "rmd", "Deterministic vs. Probabilistic matching", "Aturan pasti dan dapat diulang; skor statistik yang bisa belajar dari sampel.", "Fixed, repeatable rules; statistical scoring that can learn from samples."],
  ["rmd-link", "rmd", "Match-link vs. Match-merge", "Menghubungkan record terkait lewat cross-reference tanpa mengubahnya; menggabungkannya menjadi satu record.", "Linking related records by cross-reference without changing them; merging them into one record."],

  ["dwb-inmon", "dwb", "Inmon vs. Kimball", "Inmon: DW enterprise ternormalisasi (CIF) yang memasok mart. Kimball: dimensional model dengan conformed dimension dan Bus Matrix.", "Inmon: a normalized enterprise DW (CIF) feeding marts. Kimball: dimensional models with conformed dimensions and a Bus Matrix."],
  ["dwb-ods", "dwb", "ODS vs. Data Warehouse", "ODS: terkini, volatile, operasional. DW: historis, non-volatile, analitik.", "ODS: current, volatile, operational. DW: historical, non-volatile, analytical."],
  ["dwb-olap", "dwb", "ROLAP vs. MOLAP vs. HOLAP", "Tabel relasional; cube multidimensi; gabungan keduanya.", "Relational tables; multidimensional cubes; a mix of both."],
  ["dwb-slice", "dwb", "Slice vs. Dice", "Slice menetapkan satu nilai pada satu dimensi; dice memotong pada lebih dari dua dimensi atau lebih dari dua slice berurutan.", "A slice fixes a single value on one dimension; a dice cuts on more than two dimensions, or more than two consecutive slices."],
  ["dwb-mart", "dwb", "Data mart", "Subset data untuk satu subject area, departemen, atau proses bisnis.", "A subset of data for one subject area, department or business process."],
  ["dwb-oltp", "dwb", "OLTP vs. OLAP", "Memproses transaksi operasional harian; menganalisis data multidimensi untuk keputusan.", "Processing daily operational transactions; analyzing multidimensional data for decisions."],

  ["met-types", "met", "Business vs. Technical vs. Operational Metadata", "Definisi dan aturan; struktur dan pemetaan teknis; log, jadwal, dan statistik proses.", "Definitions and rules; technical structures and mappings; logs, schedules and run statistics."],
  ["met-lineage", "met", "Data lineage vs. Impact analysis", "Dari mana data berasal dan bagaimana berubah; apa yang terdampak bila sesuatu diubah.", "Where data came from and how it changed; what is affected if something changes."],
  ["met-arch", "met", "Centralized vs. Distributed Metadata", "Salinan dalam satu repository, sangat tersedia; portal membaca sumber real time, selalu mutakhir.", "Copies in one repository, highly available; a portal reading sources in real time, always current."],
  ["met-gloss", "met", "Business Glossary vs. Data Dictionary", "Istilah dan definisi yang disepakati bisnis; deskripsi elemen data pada database tertentu.", "Business-agreed terms and definitions; descriptions of data elements in a given database."],
  ["met-metamodel", "met", "Metamodel", "Data model dari repository Metadata itu sendiri.", "The data model of the Metadata repository itself."],
  ["met-iso", "met", "ISO/IEC 11179", "Standar Metadata registry untuk mendefinisikan dan mendaftarkan elemen data.", "The Metadata registry standard for defining and registering data elements."],

  ["dq-dims", "dq", "Six core DQ dimensions (DAMA UK)", "Completeness, Uniqueness, Timeliness, Validity, Accuracy, Consistency.", "Completeness, Uniqueness, Timeliness, Validity, Accuracy, Consistency."],
  ["dq-valid", "dq", "Validity vs. Accuracy", "Sesuai format dan domain yang ditetapkan; sesuai dengan kenyataan.", "Conforms to the defined format and domain; agrees with reality."],
  ["dq-pdca", "dq", "PDCA for Data Quality", "Plan: nilai masalah. Do: tangani akar penyebab. Check: pantau. Act: tangani isu baru.", "Plan: assess issues. Do: address root causes. Check: monitor. Act: respond to new issues."],
  ["dq-profile", "dq", "Data profiling vs. Data cleansing", "Memeriksa isi dan struktur untuk menemukan masalah; mengubah data agar memenuhi standar.", "Inspecting content and structure to find problems; changing data to meet standards."],
  ["dq-prevent", "dq", "Preventive vs. Corrective action", "Mencegah error masuk ke sistem; memperbaiki error yang sudah terjadi.", "Stopping errors from entering; fixing errors that already happened."],
  ["dq-critical", "dq", "Critical data", "Data yang paling penting bagi organisasi dan pelanggannya, misalnya untuk regulasi dan pelaporan keuangan.", "The data most important to the organization and its customers, for example for regulation and financial reporting."],
  ["dq-spc", "dq", "Common cause vs. Special cause", "Variasi wajar dari proses yang stabil; variasi tak terduga yang perlu diselidiki (SPC).", "Normal variation of a stable process; unexpected variation worth investigating (SPC)."],
];

export const FLASHCARDS = RAW.map(([id, topic, front, idText, enText]) => ({
  id: `fc-${id}`,
  topic,
  front,
  back: [idText, enText],
}));
