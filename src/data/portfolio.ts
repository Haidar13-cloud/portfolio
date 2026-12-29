export interface MediaItem {
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  slug: string
  title: string
  period?: string
  subtitle: string
  summary: string
  tags: string[]
  overview: string
  contributions: string[]
  images?: MediaItem[]
}

export const profile = {
  name: 'Haidar Yahya',
  role: 'Aspiring Automation Engineer',
  email: 'haidaryahya0713@gmail.com',
  linkedin: 'https://www.linkedin.com/in/haidar-yahya-005338361',
  github: 'https://github.com/Haidar13-cloud',
  cv: 'assets/docs/cv.pdf',
  tagline: 'Mahasiswa Mekatronika dan Kecerdasan Buatan UPI yang merancang sistem IoT, embedded hardware, dan model Machine Learning.',
  interests: ['Machine Learning', 'Robotics', 'Embedded Systems', 'IoT', 'UI/UX'],
  about: [
    'Mahasiswa Aktif Program Studi Mekatronika dan Kecerdasan Buatan yang berdedikasi dan berorientasi pada hasil.',
    'Memiliki pengalaman komprehensif dalam pengembangan sistem Internet of Things (IoT) dan Embedded Systems, dan Machine Learning.',
    'Mampu mengintegrasikan pemikiran analitis dengan inovasi teknologi untuk menghasilkan solusi otomasi dan efisiensi operasional.',
  ],
  education: {
    school: 'Universitas Pendidikan Indonesia',
    major: 'Mekatronika dan Kecerdasan Buatan',
    level: 'Mahasiswa Aktif (Semester 6)',
  },
}

export const skillGroups = [
  { title: 'Pemrograman', icon: 'code', items: ['Python', 'Java', 'C/C++', 'MATLAB', 'MySQL'] },
  { title: 'IT & Automation', icon: 'cpu', items: ['Arduino', 'ESP32', 'Proteus', 'PLC CX-Programmer'] },
  { title: 'Desain & CAD', icon: 'pen', items: ['Fusion 360', 'AutoCAD', 'Figma', 'Canva'] },
  { title: 'Produktivitas', icon: 'tool', items: ['Visual Studio Code', 'Microsoft Office'] },
] as const

export const projects: Project[] = [
  {
    slug: 'smart-wheel',
    title: 'SMART-WHEEL: Kursi Roda Mini Adaptif',
    period: 'Okt – Dec 2026',
    subtitle: 'Pengendalian kecepatan adaptif berbasis IoT dan Machine Learning klasik.',
    summary: 'Prototipe kursi roda elektrik berskala mini dengan klasifikasi kondisi jalan berbasis Machine Learning dan kendali IoT.',
    tags: ['ESP32', 'Machine Learning', 'IoT'],
    overview: 'Rancangan prototipe kursi roda elektrik mini yang memadukan kendali manual melalui remote ESP32, klasifikasi permukaan jalan berbasis sensor inersia dan Machine Learning klasik, serta pengendalian kecepatan roda yang adaptif. Prototipe memakai dua roda belakang bermotor DC ber-encoder dan dua roda caster depan. Pengguna tetap menentukan arah dan perintah gerak, sementara sistem membatasi kecepatan aktual berdasarkan kondisi lintasan dan keselamatan.',
    contributions: [
      'Pengembangan infrastruktur hardware (mikrokontroler, motor, sensor).',
      'Perumusan ruang lingkup pengembangan model Machine Learning.',
    ],
    images: [
      { src: 'assets/img/projects/smart-wheel-1.webp', alt: 'Dokumentasi prototipe SMART-WHEEL tampak depan', width: 787, height: 1400 },
      { src: 'assets/img/projects/smart-wheel-2.webp', alt: 'Dokumentasi rangkaian hardware SMART-WHEEL', width: 787, height: 1400 },
    ],
  },
  {
    slug: 'automated-sorting-conveyor',
    title: 'Automated Sorting Conveyor Simulation',
    period: 'Apr – May 2026',
    subtitle: 'Simulasi konveyor pemilah berbasis PLC Omron CP1L dan HMI NS5.',
    summary: 'Simulasi sistem konveyor pemilah otomatis menggunakan PLC Omron CP1L dengan mode auto/manual, alarm interlock, dan antarmuka HMI NS5.',
    tags: ['PLC CX-Programmer', 'Omron CP1L', 'NS5 HMI'],
    overview: 'Simulasi sistem konveyor pemilah otomatis yang diprogram pada PLC Omron CP1L menggunakan CX-Programmer dengan dukungan mode operasi auto/manual, sistem alarm interlock, serta antarmuka NS5 HMI untuk kendali operator, pemantauan status, dan penghitungan produk.',
    contributions: [
      'Memprogram simulasi konveyor pemilah pada PLC Omron CP1L dengan mode auto/manual dan alarm interlock menggunakan CX-Programmer.',
      'Merancang antarmuka NS5 HMI untuk kendali operator, pemantauan status sistem, dan penghitungan produk.',
    ],
    images: [
      { src: 'assets/img/projects/conveyor.webp', alt: 'Simulasi Automated Sorting Conveyor pada CX-Programmer dan NS5 HMI', width: 945, height: 751 },
    ],
  },
  {
    slug: 'bless-industrial-hub',
    title: 'BLESS Industrial Hub',
    period: 'Okt – Dec 2026',
    subtitle: 'Web-Based Inventory Management System dengan storefront pelanggan & panel admin.',
    summary: 'Sistem manajemen inventaris berbasis web dengan 2 antarmuka (customer storefront & admin panel) serta 10+ modul operasional menggunakan Node.js dan SQLite.',
    tags: ['Node.js', 'SQLite', 'JavaScript'],
    overview: 'Prototipe sistem manajemen inventaris berbasis web dengan 2 antarmuka (customer storefront dan admin panel) menggunakan Node.js, SQLite, HTML, CSS, dan JavaScript. Mencakup 10+ modul operasional mulai dari katalog produk, inventaris, pesanan, pemasok, pengiriman, hingga pelaporan.',
    contributions: [
      'Mengembangkan prototipe inventaris berbasis web dengan 2 antarmuka (customer storefront dan admin panel) menggunakan Node.js, SQLite, HTML, CSS, dan JavaScript.',
      'Mengimplementasikan 10+ modul operasional yang mencakup katalog produk, inventaris, pesanan, pemasok, pengiriman, dan pelaporan dengan operasi CRUD serta otomasi proses bisnis.',
    ],
    images: [
      { src: 'assets/img/projects/bless.webp', alt: 'Antarmuka BLESS Industrial Hub', width: 1400, height: 862 },
    ],
  },
  {
    slug: 'pomodoro-plus',
    title: 'Pomodoro+ | Java Desktop Application',
    period: 'Nov 2025 – Jan 2026',
    subtitle: 'Aplikasi desktop produktivitas berbasis Java 21, JavaFX, Maven, dan MySQL.',
    summary: 'Aplikasi desktop produktivitas Pomodoro dengan Java 21, JavaFX, Maven, arsitektur MVC (11 FXML views, 7 models), 7 DAO JDBC/MySQL, dan hashing SHA-256.',
    tags: ['Java 21', 'JavaFX', 'MySQL'],
    overview: 'Aplikasi desktop produktivitas Pomodoro yang dikembangkan menggunakan Java 21, JavaFX, dan Maven dengan menerapkan arsitektur MVC pada 11 tampilan FXML dan 7 model, serta didukung 7 kelas DAO berbasis JDBC dan MySQL untuk persistensi data dan keamanan autentikasi pengguna melalui SHA-256 password hashing.',
    contributions: [
      'Mengembangkan aplikasi desktop produktivitas Pomodoro menggunakan Java 21, JavaFX, dan Maven dengan arsitektur MVC di 11 tampilan FXML dan 7 model.',
      'Mengimplementasikan 7 kelas DAO dengan JDBC dan MySQL untuk persistensi data serta mengamankan autentikasi pengguna melalui SHA-256 password hashing.',
    ],
    images: [
      { src: 'assets/img/projects/pomodoro-1.webp', alt: 'Tampilan utama aplikasi desktop Pomodoro+', width: 1400, height: 875 },
      { src: 'assets/img/projects/pomodoro-2.webp', alt: 'Tampilan fitur statistik dan manajemen tugas Pomodoro+', width: 1400, height: 875 },
    ],
  },
  {
    slug: 'ppg-signal',
    title: 'Analisis & Pengolahan Sinyal PPG',
    period: 'Sept – Okt 2026',
    subtitle: 'Implementasi Python pada rekaman sinyal PPG 60 detik.',
    summary: 'Implementasi Python untuk pemrosesan sinyal PPG, filtering, dan estimasi BPM melalui Peak Detection dan FFT.',
    tags: ['Python', 'FFT', 'Signal Processing'],
    overview: 'Proyek ini menerapkan konsep Sinyal dan Sistem pada pengolahan Photoplethysmography (PPG) secara bertahap: visualisasi karakteristik raw signal, pengurangan derau yang mengganggu pembacaan denyut, serta analisis frekuensi dan waktu untuk estimasi Beats Per Minute (BPM).',
    contributions: [
      'Menampilkan karakteristik sinyal raw PPG hasil perekaman.',
      'Melakukan filtering untuk mengurangi komponen frekuensi pengganggu.',
      'Menghitung estimasi BPM dengan Peak Detection.',
      'Menghitung estimasi BPM di domain frekuensi dengan Fast Fourier Transform (FFT).',
      'Mengevaluasi sinyal sebelum dan sesudah difilter, secara visual dan kuantitatif.',
    ],
    images: [
      { src: 'assets/img/projects/ppg-signal.webp', alt: 'Grafik hasil analisis dan filtering sinyal PPG', width: 1130, height: 562 },
    ],
  },
  {
    slug: 'kosan-ku',
    title: 'Kosan-Ku: Sistem Keamanan Kos',
    period: 'Apr – Jun 2026',
    subtitle: 'Perancangan UI/UX aplikasi keamanan dengan pendekatan User-Centered Design.',
    summary: 'Perancangan antarmuka aplikasi sistem keamanan kos dengan pendekatan User-Centered Design di Figma.',
    tags: ['Figma', 'UCD', 'UI/UX'],
    overview: 'Proyek perancangan antarmuka aplikasi keamanan kos dengan pendekatan empati dan pemecahan masalah yang berpusat pada pengguna, agar penghuni dapat mengakses informasi keamanan dan berinteraksi dengan sistem secara lebih intuitif dan cepat. Desain dievaluasi langsung oleh 10 responden dengan Single Ease Question (SEQ) untuk memvalidasi interaksi prototipe.',
    contributions: [
      'Merancang antarmuka aplikasi menggunakan Figma.',
      'Menerapkan metode User-Centered Design (UCD).',
      'Berkolaborasi dan berkomunikasi lintas disiplin.',
      'Mengumpulkan umpan balik desain melalui evaluasi 10 responden (SEQ).',
    ],
    images: [
      { src: 'assets/img/projects/kosanku.webp', alt: 'Desain antarmuka UI/UX aplikasi Kosan-Ku di Figma', width: 1400, height: 1082 },
    ],
  },
  {
    slug: 'fire-robot',
    title: 'Robot Line Follower Pemadam Api',
    period: 'Okt – Dec 2026',
    subtitle: 'Robot otonom pengikut lintasan dengan deteksi api.',
    summary: 'Robot yang dirancang untuk mengikuti lintasan, mendeteksi sumber api, dan melakukan proses pemadaman secara otomatis.',
    tags: ['Robotics', 'Sensor', 'Automation'],
    overview: 'Pengembangan robot yang dirancang untuk mengikuti lintasan, mendeteksi sumber api, dan melakukan proses pemadaman secara otomatis.',
    contributions: ['Wiring', 'Solder', 'Test', 'Troubleshooting'],
    images: [
      { src: 'assets/img/projects/line-follower.webp', alt: 'Dokumentasi Robot Line Follower Pemadam Api', width: 960, height: 1280 },
    ],
  },
  {
    slug: 'chili-monitoring',
    title: 'Sistem Monitoring Tanaman Cabai',
    period: 'Okt – Dec 2025',
    subtitle: 'Embedded system dengan Fuzzy Logic untuk peringatan dini.',
    summary: 'Embedded system Arduino dengan sensor suhu, kelembapan, dan cahaya. Data diproses menggunakan Fuzzy Logic (Python) untuk peringatan dini.',
    tags: ['Arduino', 'Fuzzy Logic', 'Python'],
    overview: 'Embedded system berbasis Arduino dengan sensor suhu, kelembapan, dan cahaya. Data sensor diproses menggunakan Fuzzy Logic (Python) untuk memberikan peringatan dini pada tanaman cabai.',
    contributions: ['Wiring', 'Troubleshooting', 'Pengambilan Data'],
    images: [
      { src: 'assets/img/projects/monitoring-cabai.webp', alt: 'Dokumentasi sistem monitoring tanaman cabai berbasis Arduino', width: 1400, height: 788 },
    ],
  },
  {
    slug: 'package-delay-prediction',
    title: 'Model Prediksi Keterlambatan Paket',
    period: 'Okt – Nov 2026',
    subtitle: 'Klasifikasi biner dan rekomendasi tindakan untuk hub ekspedisi Bandung.',
    summary: 'Model klasifikasi biner untuk memprediksi risiko keterlambatan paket saat penjemputan di hub ekspedisi Bandung beserta rekomendasi staf layanan pelanggan.',
    tags: ['Python', 'Machine Learning', 'LightGBM'],
    overview: 'Model klasifikasi biner yang memprediksi apakah sebuah paket akan terlambat, berdasarkan data saat paket dijemput di hub ekspedisi Bandung (studi kasus dengan data fiktif). Model mengeluarkan probabilitas terlambat dan rekomendasi untuk staf layanan pelanggan: aman, kabari pelanggan, atau prioritaskan.',
    contributions: [
      'Melakukan preprocessing data.',
      'Mengembangkan fitur berbasis pola operasional dan membandingkan Logistic Regression dengan LightGBM menggunakan pembagian data berbasis waktu.',
      'Memilih model sederhana yang terkalibrasi dan mudah diinterpretasikan.',
    ],
    images: [
      { src: 'assets/img/projects/keterlambatan-paket.webp', alt: 'Hasil model prediksi keterlambatan paket', width: 1400, height: 668 },
    ],
  },
  {
    slug: 'water-resource-forecasting',
    title: 'Forecasting and Classification of Water Resource Availability',
    period: 'Aug – Okt 2026',
    subtitle: 'Sistem prakiraan kebutuhan air 12 bulan dan klasifikasi status risiko bulanan.',
    summary: 'Sistem prakiraan kebutuhan air 12 bulan ke depan, klasifikasi status risiko bulanan, dan simulasi skenario beban infrastruktur data center.',
    tags: ['Python', 'Machine Learning', 'Forecasting'],
    overview: 'Sistem prakiraan dan peringatan dini untuk membantu perencanaan air kota. Sistem ini memprakirakan kebutuhan air 12 bulan ke depan, membandingkannya dengan pasokan, lalu menerjemahkannya menjadi status risiko bulanan (Rendah, Waspada, Tinggi). Fitur skenario data center memungkinkan pengguna menguji dampak beban infrastruktur baru terhadap tekanan air setempat. Diuji pada data California, belum pada data Indonesia; indikator tekanan adalah alat bantu keputusan, bukan indeks resmi.',
    contributions: [
      'Membantu proses riset dan eksplorasi data.',
      'Mengembangkan model Machine Learning.',
      'Menyusun pipeline data untuk mendukung pengolahan dan analisis dataset.',
    ],
    images: [
      { src: 'assets/img/projects/forecasting.webp', alt: 'Visualisasi sistem Forecasting and Classification of Water Resource Availability', width: 1400, height: 786 },
    ],
  },
]

export interface Entry {
  period: string
  title: string
  org: string
  desc?: string
  photos?: MediaItem[]
}

export const achievements: Entry[] = [
  {
    period: '2026',
    title: 'Juara 3, Data Mining IT Competition',
    org: 'ICONFEST (Informatics Conference and Festival) 2026 · Tim 3 orang',
    desc: 'Proyek: Forecasting and Classification of Water Resource Availability.',
    photos: [
      {
        src: 'assets/img/experience/iconfest-1.webp',
        alt: 'Dokumentasi Juara 3 Data Mining IT Competition ICONFEST 2026 bersama tim',
        width: 1400,
        height: 933,
      },
      {
        src: 'assets/img/experience/iconfest-2.webp',
        alt: 'Dokumentasi penyerahan penghargaan ICONFEST 2026',
        width: 1400,
        height: 933,
      },
    ],
  },
  { period: '2026', title: 'Tahap Penyisihan, Big Data Challenge', org: 'Kompetisi Statistika Ria dan Festival Sains Data 2026 · Tim 3 orang' },
  {
    period: 'Jan – Des 2025',
    title: 'Staff Komisi 1, HIMATRONIKA AI',
    org: 'Himpunan Mahasiswa Prodi Mekatronika dan Kecerdasan Buatan',
    desc: 'Mengawasi ruang lingkup dan pelaksanaan program kerja pada Departemen Kemitraan dan Ekonomi Kreatif.',
    photos: [
      {
        src: 'assets/img/experience/himpunan-1.webp',
        alt: 'Dokumentasi kegiatan HIMATRONIKA AI',
        width: 1400,
        height: 933,
      },
      {
        src: 'assets/img/experience/himpunan-2.webp',
        alt: 'Dokumentasi Komisi 1 HIMATRONIKA AI',
        width: 1400,
        height: 1293,
      },
      {
        src: 'assets/img/experience/himpunan-3.webp',
        alt: 'Dokumentasi pengawasan Departemen Kemitraan dan Ekonomi Kreatif HIMATRONIKA AI',
        width: 1134,
        height: 1400,
      },
    ],
  },
]

export const certificatePhotos: MediaItem[] = [
  { src: 'assets/img/certificates/iconfest-cert.webp', alt: 'Sertifikat Juara 3 ICONFEST 2026', width: 1400, height: 966 },
  { src: 'assets/img/certificates/hcia-ai.webp', alt: 'Sertifikat HCIA-AI Huawei / Digitalent KOMDIGI', width: 1400, height: 990 },
  { src: 'assets/img/certificates/ai-ready-asean.webp', alt: 'Sertifikat AI Ready ASEAN The Asia Foundation', width: 1400, height: 990 },
  { src: 'assets/img/certificates/dasar-ai.webp', alt: 'Sertifikat Pengenalan Dasar Artificial Intelligence', width: 1400, height: 990 },
  { src: 'assets/img/certificates/python-essentials-1.webp', alt: 'Sertifikat Python Essentials 1', width: 1400, height: 949 },
  { src: 'assets/img/certificates/coursera.webp', alt: 'Sertifikat Coursera', width: 1400, height: 1082 },
  { src: 'assets/img/certificates/ibm.webp', alt: 'Sertifikat IBM', width: 1082, height: 1400 },
]
