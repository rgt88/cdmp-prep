/**
 * Format soal (berlaku di semua file dalam folder ini):
 *   { id, topic, kind, q: [id, en], o: [[opsi, alasanId, alasanEn], ...] }
 * - Opsi PERTAMA selalu jawaban benar. Aplikasi mengacak urutan A–D saat ditampilkan.
 * - opsi: string (sama di kedua bahasa) atau [id, en].
 * - kind: "def" konsep, "case" skenario, "ctx" Context Diagram.
 */
export default [
  // ───────── Data Management Process
  { id: "dmp-1", topic: "dmp", kind: "def",
    q: ["Manakah pernyataan yang PALING tepat menggambarkan sifat data sebagai aset menurut DMBOK2?", "Which statement BEST describes the nature of data as an asset according to DMBOK2?"],
    o: [
      [["Data tidak habis ketika dipakai banyak pihak sekaligus", "Data is not consumed even when many people use it at once"], "Data tidak berwujud dan tidak aus saat dipakai. Sifat ini membedakannya dari aset fisik dan keuangan.", "Data is intangible and does not wear out through use, which sets it apart from physical and financial assets."],
      [["Data mudah dibuat ulang bila hilang atau rusak", "Data is easy to recreate if lost or destroyed"], "Kebalikannya: data mudah disalin, tetapi sulit direproduksi bila hilang.", "The opposite: data is easy to copy but hard to reproduce once lost."],
      [["Nilai data sudah punya standar akuntansi yang baku", "The value of data has a settled accounting standard"], "Belum ada standar baku untuk menilai data dalam satuan uang.", "There is no settled standard for putting a monetary value on data."],
      [["Data hanya bernilai setelah dimuat ke dalam data warehouse", "Data gains value only after it is loaded into a data warehouse"], "Nilai data muncul dari pemakaiannya, di sistem mana pun ia berada.", "Value comes from use, whatever system the data sits in."],
    ] },
  { id: "dmp-2", topic: "dmp", kind: "ctx",
    q: ["Di pusat DAMA Wheel (DAMA-DMBOK2 Data Management Framework) terdapat Knowledge Area apa?", "Which Knowledge Area sits at the center of the DAMA Wheel (DAMA-DMBOK2 Data Management Framework)?"],
    o: [
      ["Data Governance", "Governance berada di tengah karena memberi konsistensi dan keseimbangan bagi semua fungsi lain.", "Governance is central because it brings consistency and balance to every other function."],
      ["Metadata Management", "Metadata dibutuhkan semua fungsi, tetapi letaknya di lingkar luar roda.", "Metadata supports every function but sits on the outer ring."],
      ["Data Quality", "Data Quality adalah salah satu Knowledge Area di lingkar luar.", "Data Quality is one of the Knowledge Areas on the outer ring."],
      ["Data Architecture", "Data Architecture juga berada di lingkar luar roda.", "Data Architecture is also on the outer ring."],
    ] },
  { id: "dmp-3", topic: "dmp", kind: "case",
    q: ["Hasil Data Management Maturity Assessment (DMMA) menunjukkan proses suatu perusahaan sudah distandardisasi dan dipakai konsisten di seluruh organisasi, tetapi belum diukur secara kuantitatif. Ini paling cocok dengan level berapa?", "A Data Management Maturity Assessment (DMMA) shows that processes are standardized and used consistently across the organization but not yet measured quantitatively. Which level fits best?"],
    o: [
      ["Level 3: Defined", "Di level Defined, standar ditetapkan dan dipakai organisasi secara luas. Pengukuran kuantitatif baru menjadi ciri level 4.", "At Defined, standards are set and used organization-wide. Quantitative measurement is the mark of level 4."],
      ["Level 2: Repeatable", "Di level 2 baru ada disiplin proses minimum dan peran mulai muncul, belum konsisten seluruh organisasi.", "Level 2 has only minimum process discipline and emerging roles, not organization-wide consistency."],
      ["Level 4: Managed", "Level 4 menuntut proses yang sudah diukur dan dikendalikan dengan metrik.", "Level 4 requires processes that are quantified and controlled through metrics."],
      ["Level 1: Initial / Ad hoc", "Level 1 bergantung pada segelintir orang ahli dan tool seadanya, dengan sedikit atau tanpa governance.", "Level 1 relies on a few experts and limited tools, with little or no governance."],
    ] },
  { id: "dmp-4", topic: "dmp", kind: "def",
    q: ["Dalam data lifecycle versi DMBOK2, aktivitas apa yang terjadi SEBELUM data dibuat atau diperoleh (Create/Obtain)?", "In the DMBOK2 data lifecycle, what happens BEFORE data is created or obtained?"],
    o: [
      ["Plan, Design & Enable", "Lifecycle dimulai dengan Plan lalu Design & Enable, sebelum Create/Obtain, Store/Maintain, Use, Enhance, dan Dispose.", "The lifecycle starts with Plan, then Design & Enable, followed by Create/Obtain, Store/Maintain, Use, Enhance and Dispose."],
      ["Store & Maintain", "Penyimpanan baru mungkin dilakukan setelah data ada.", "Storage only makes sense once data exists."],
      ["Enhance", "Enhance terjadi setelah data dipakai, dan bisa memicu putaran lifecycle baru.", "Enhance follows use and may start a new lifecycle loop."],
      ["Use & Dispose", "Use dan Dispose berada di bagian akhir lifecycle.", "Use and Dispose are late lifecycle stages."],
    ] },
  { id: "dmp-5", topic: "dmp", kind: "case",
    q: ["Perusahaan membeli aplikasi baru dan langsung menghadapi masalah kualitas data. Menurut DMBOK Pyramid (Aiken), apa yang perlu diperkuat di fase berikutnya agar kualitas data membaik?", "A company buys a new application and quickly runs into data quality problems. In the DMBOK Pyramid (Aiken), what must be strengthened next for quality to improve?"],
    o: [
      ["Metadata dan Data Architecture", "Di fase 2, organisasi menyadari bahwa kualitas bergantung pada Metadata yang andal dan arsitektur yang konsisten.", "In phase 2 the organization learns that quality depends on reliable Metadata and consistent architecture."],
      ["Data Mining dan Big Data Analytics", "Ini puncak piramida (fase 4) yang baru efektif bila fondasinya sudah kuat.", "These sit at the top (phase 4) and pay off only when the foundation is solid."],
      ["Data Warehousing dan Business Intelligence", "DW/BI didukung oleh governance di fase 3, bukan jawaban langsung untuk masalah fase 2.", "DW/BI is enabled by governance in phase 3, not the direct answer to a phase 2 problem."],
      ["Document & Content Management", "Knowledge area ini berkembang di fase 3 bersama Data Governance.", "This knowledge area develops in phase 3 alongside Data Governance."],
    ] },
  { id: "dmp-6", topic: "dmp", kind: "ctx",
    q: ["Tiga deliverable apa yang umumnya dihasilkan dari perencanaan strategi data management?", "Which three deliverables typically come out of data management strategic planning?"],
    o: [
      ["Charter, Scope Statement, Implementation Roadmap", "Charter memuat visi dan business case, Scope Statement memuat sasaran, dan Roadmap memuat program, proyek, serta milestone.", "The Charter holds vision and business case, the Scope Statement holds goals, and the Roadmap lists programs, projects and milestones."],
      ["Conceptual, Logical, Physical Data Model", "Ini deliverable Data Modeling and Design.", "These are Data Modeling and Design deliverables."],
      ["Data Quality SLA, Profiling Report, Issue Log", "Ini keluaran operasional Data Quality.", "These are operational Data Quality outputs."],
      ["Metamodel, Data Lineage, Impact Analysis", "Ini deliverable Metadata Management.", "These are Metadata Management deliverables."],
    ] },

  // ───────── Big Data & Data Science
  { id: "bds-1", topic: "bds", kind: "def",
    q: ["Dalam karakteristik \"V\" Big Data, istilah Veracity merujuk pada apa?", "Among the Big Data \"Vs\", what does Veracity refer to?"],
    o: [
      [["Seberapa dapat dipercaya data tersebut", "How trustworthy the data is"], "Veracity menyangkut tingkat kepercayaan dan keandalan data.", "Veracity is about the trustworthiness and reliability of the data."],
      [["Kecepatan data ditangkap dan dibagikan", "How fast data is captured and shared"], "Itu Velocity.", "That is Velocity."],
      [["Seberapa sulit data dipakai atau diintegrasikan", "How difficult the data is to use or integrate"], "Itu Viscosity.", "That is Viscosity."],
      [["Seberapa sering data berubah sehingga masa gunanya pendek", "How often data changes and so how long it stays useful"], "Itu Volatility.", "That is Volatility."],
    ] },
  { id: "bds-2", topic: "bds", kind: "case",
    q: ["Tim ritel ingin sistem merekomendasikan tindakan harga terbaik berdasarkan simulasi berbagai skenario. Jenis analytics apa yang dibutuhkan?", "A retail team wants a system to recommend the best pricing action after simulating scenarios. Which type of analytics is this?"],
    o: [
      ["Prescriptive analytics", "Prescriptive menyarankan tindakan yang memengaruhi hasil, sering disebut foresight.", "Prescriptive analytics recommends actions that influence outcomes, often called foresight."],
      ["Predictive analytics", "Predictive hanya memperkirakan kemungkinan hasil dan tidak merekomendasikan tindakan.", "Predictive analytics estimates likely outcomes but does not recommend actions."],
      ["Descriptive analytics", "Descriptive melaporkan apa yang sudah terjadi, seperti pada DW/BI tradisional.", "Descriptive analytics reports what already happened, as in traditional DW/BI."],
      ["Data profiling", "Profiling memeriksa struktur dan isi data. Ini bukan jenis analytics untuk keputusan bisnis.", "Profiling inspects data structure and content; it is not decision analytics."],
    ] },
  { id: "bds-3", topic: "bds", kind: "case",
    q: ["Data lake sebuah bank berisi ribuan file tanpa katalog, pemilik, maupun deskripsi asal-usul. Analis berhenti memakainya. Kontrol apa yang PALING tepat dibangun sejak proses ingest?", "A bank's data lake holds thousands of files with no catalog, owner or origin description, and analysts have stopped using it. Which control should BEST have been built in from ingestion?"],
    o: [
      [["Pengelolaan Metadata saat data masuk", "Managing Metadata as data comes in"], "Inventaris dan Metadata sejak ingest mencegah data lake berubah menjadi data swamp.", "Inventory and Metadata at ingestion keep a data lake from becoming a data swamp."],
      [["Normalisasi seluruh file ke 3NF", "Normalizing every file to 3NF"], "Memaksakan skema di awal menghilangkan manfaat data lake dan tidak menjawab soal katalog.", "Forcing a schema up front defeats the purpose of a lake and does not create a catalog."],
      [["Penambahan kapasitas storage dan node", "Adding storage capacity and nodes"], "Masalahnya keterlacakan, bukan kapasitas.", "The problem is findability, not capacity."],
      [["Pemindahan semua data ke OLAP cube", "Moving all data into OLAP cubes"], "Cube cocok untuk analisis terstruktur dan tidak mendokumentasikan data mentah.", "Cubes suit structured analysis and do not document raw data."],
    ] },
  { id: "bds-4", topic: "bds", kind: "def",
    q: ["Algoritma mengelompokkan pelanggan ke dalam segmen tanpa label yang ditentukan sebelumnya. Ini termasuk jenis machine learning apa?", "An algorithm groups customers into segments without any predefined labels. Which kind of machine learning is this?"],
    o: [
      ["Unsupervised learning", "Unsupervised learning mencari pola tersembunyi tanpa label, contohnya clustering.", "Unsupervised learning finds hidden patterns without labels; clustering is an example."],
      ["Supervised learning", "Supervised learning butuh data latih berlabel.", "Supervised learning needs labelled training data."],
      ["Reinforcement learning", "Reinforcement learning mengoptimalkan tindakan terhadap suatu tujuan lewat umpan balik.", "Reinforcement learning optimizes actions toward a goal through feedback."],
      ["Deterministic matching", "Ini teknik pencocokan entitas di MDM.", "This is an entity matching technique from MDM."],
    ] },
  { id: "bds-5", topic: "bds", kind: "ctx",
    q: ["Dalam Context Diagram Big Data and Data Science, aktivitas mana yang dilakukan PERTAMA?", "In the Big Data and Data Science Context Diagram, which activity comes FIRST?"],
    o: [
      ["Define Big Data strategy and business needs", "Strategi dan kebutuhan bisnis menentukan sumber data, metode, dan ukuran keberhasilan berikutnya.", "Strategy and business needs drive the sources, methods and success measures that follow."],
      ["Acquire and ingest data sources", "Ingest dilakukan setelah sumber data dipilih.", "Ingestion happens after sources are chosen."],
      ["Develop data science hypotheses and methods", "Hipotesis disusun setelah data tersedia dan kebutuhan dipahami.", "Hypotheses come once data is available and needs are understood."],
      ["Deploy and monitor", "Ini aktivitas terakhir.", "This is the last activity."],
    ] },
  { id: "bds-6", topic: "bds", kind: "def",
    q: ["Pada Services-Based Architecture (mirip Lambda architecture) untuk Big Data, lapisan mana yang hanya berisi data real-time?", "In a Services-Based Architecture (similar to Lambda) for Big Data, which layer holds only real-time data?"],
    o: [
      ["Speed layer", "Speed layer berisi data terbaru saja, seperti ODS, untuk melengkapi hasil dari batch layer.", "The speed layer holds only the most recent data, much like an ODS, complementing the batch layer."],
      ["Batch layer", "Batch layer berisi data terbaru sekaligus historis, mirip data lake.", "The batch layer holds both recent and historical data, like a data lake."],
      ["Serving layer", "Serving layer menggabungkan dan menyajikan data dari kedua lapisan lain.", "The serving layer joins and presents data from the other two layers."],
      ["Staging layer", "Staging adalah area perantara di arsitektur DW klasik.", "Staging is an intermediate area in classic DW architectures."],
    ] },

  // ───────── Data Ethics
  { id: "eth-1", topic: "eth", kind: "case",
    q: ["Startup mengumpulkan nomor telepon untuk verifikasi login, lalu memakainya untuk iklan tanpa memberi tahu pengguna. Prinsip GDPR mana yang PALING langsung dilanggar?", "A startup collects phone numbers for login verification, then uses them for advertising without telling users. Which GDPR principle is MOST directly violated?"],
    o: [
      ["Purpose limitation", "Data pribadi hanya boleh diproses untuk tujuan spesifik yang disampaikan saat pengumpulan.", "Personal data may be processed only for the specific purposes stated at collection."],
      ["Storage limitation", "Prinsip ini membatasi lamanya data disimpan. Itu bukan masalah utama di sini.", "This limits how long data is kept, which is not the core issue here."],
      ["Accuracy", "Tidak ada indikasi datanya salah.", "Nothing suggests the data is wrong."],
      ["Data minimization", "Prinsip ini membatasi banyaknya data yang dikumpulkan. Di sini yang bermasalah adalah perubahan tujuannya.", "This limits how much is collected; the issue here is the changed purpose."],
    ] },
  { id: "eth-2", topic: "eth", kind: "def",
    q: ["Tiga prinsip Belmont yang diadaptasi untuk etika data adalah Respect for Persons, Beneficence, dan apa?", "The three Belmont principles adapted to data ethics are Respect for Persons, Beneficence, and what?"],
    o: [
      ["Justice", "Justice menuntut perlakuan yang adil dan setara, misalnya memastikan tidak ada kelompok yang dirugikan oleh pemakaian data.", "Justice demands fair and equitable treatment, for instance that no group is harmed by how data is used."],
      ["Transparency", "Transparency adalah prinsip GDPR, bukan salah satu dari tiga prinsip Belmont.", "Transparency is a GDPR principle, not one of the three Belmont principles."],
      ["Profitability", "Keuntungan bukan prinsip etika Belmont.", "Profit is not a Belmont ethical principle."],
      ["Accountability", "Accountability termasuk prinsip GDPR dan GARP.", "Accountability belongs to GDPR and GARP."],
    ] },
  { id: "eth-3", topic: "eth", kind: "case",
    q: ["Seorang analis memotong sumbu Y grafik agar kenaikan 1% tampak dramatis dalam laporan ke investor. Praktik berisiko apakah ini?", "An analyst truncates a chart's Y axis so a 1% rise looks dramatic in an investor report. Which risky practice is this?"],
    o: [
      ["Misleading visualization", "Mengubah skala untuk menimbulkan kesan palsu tergolong visualisasi menyesatkan, meskipun angkanya benar.", "Changing the scale to create a false impression is misleading visualization, even when the numbers are right."],
      ["Biased sampling", "Bias sampling terjadi pada cara memilih data, bukan cara menampilkannya.", "Sampling bias is about how data is selected, not displayed."],
      ["Data obfuscation", "Obfuscation menyamarkan data untuk melindungi privasi.", "Obfuscation disguises data to protect privacy."],
      ["Market timing", "Timing menyangkut memilih waktu pelaporan untuk memengaruhi persepsi.", "Timing is about choosing when to report in order to influence perception."],
    ] },
  { id: "eth-4", topic: "eth", kind: "def",
    q: ["Mengapa kepatuhan hukum saja tidak cukup sebagai dasar etika penanganan data?", "Why is legal compliance alone not enough as a basis for ethical data handling?"],
    o: [
      [["Hukum sering tertinggal dari perkembangan teknologi", "Law often lags behind technology and its effects"], "Etika menilai dampak pada manusia dan potensi penyalahgunaan, termasuk pada hal yang belum diatur hukum.", "Ethics weighs impact on people and potential misuse, including in areas law does not yet cover."],
      [["Regulasi data hanya berlaku untuk lembaga pemerintah", "Data regulation applies only to government bodies"], "Regulasi seperti GDPR berlaku juga bagi organisasi swasta.", "Regulations such as GDPR also apply to private organizations."],
      [["Kepatuhan menjadi tanggung jawab tim TI saja", "Compliance is solely the IT team's responsibility"], "Kepatuhan adalah tanggung jawab seluruh organisasi.", "Compliance is an organization-wide responsibility."],
      [["Etika menggantikan kewajiban mematuhi hukum", "Ethics replaces the duty to comply with law"], "Etika melengkapi kepatuhan dan tidak menggantikannya.", "Ethics complements compliance; it does not replace it."],
    ] },
  { id: "eth-5", topic: "eth", kind: "ctx",
    q: ["Aktivitas pertama dalam membangun budaya penanganan data yang etis menurut Context Diagram Data Handling Ethics adalah...", "According to the Data Handling Ethics Context Diagram, the first activity in building an ethical data culture is to..."],
    o: [
      ["Review current-state data handling practices", "Organisasi perlu memahami praktik yang berjalan sebelum menetapkan prinsip, strategi, dan pelatihan.", "The organization must understand current practice before setting principles, strategy and training."],
      ["Communicate and educate staff", "Edukasi dilakukan setelah strategi dan prinsip ditetapkan.", "Education comes after principles and strategy are set."],
      ["Monitor and maintain alignment", "Pemantauan adalah aktivitas kontrol di bagian akhir.", "Monitoring is a control activity near the end."],
      ["Address practice gaps", "Kesenjangan baru dapat ditutup setelah ditemukan lewat review.", "Gaps can be closed only after the review reveals them."],
    ] },
  { id: "eth-6", topic: "eth", kind: "case",
    q: ["Peneliti terus mencoba kombinasi variabel sampai menemukan korelasi yang mendukung dugaan awalnya, lalu hanya melaporkan hasil itu. Jenis bias apa ini?", "A researcher keeps trying variable combinations until one supports the initial guess, then reports only that result. What bias is this?"],
    o: [
      ["Hunch and search", "Analis berangkat dari firasat lalu hanya memakai data yang mengonfirmasinya.", "The analyst starts from a hunch and uses only the data that confirms it."],
      ["Biased sampling methodology", "Bias ini berasal dari metode pemilihan sampel yang tidak representatif.", "That bias comes from an unrepresentative sampling method."],
      ["Context and culture bias", "Bias ini muncul dari sudut pandang budaya tertentu saat menafsirkan data.", "That bias comes from a particular cultural viewpoint when interpreting data."],
      ["Data redaction", "Redaction menghapus informasi sensitif. Ini bukan bias analisis.", "Redaction removes sensitive information; it is not an analysis bias."],
    ] },
];
