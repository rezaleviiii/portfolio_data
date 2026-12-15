// Isi bawaan website, diambil dari CV Muhammad Reza Pahlevi.
// Semua teks di sini bisa diganti lewat halaman /admin.

export const defaultData = {
  // Naikkan angka ini bila bentuk data berubah; isi lama yang tidak cocok akan diabaikan.
  schemaVersion: 3,

  meta: {
    title: 'Muhammad Reza Pahlevi — Portofolio Data Science',
    description:
      'Portofolio Muhammad Reza Pahlevi, lulusan S1 Sistem Informasi Universitas Amikom Purwokerto (IPK 3,74). Pengalaman di pengolahan data, machine learning, dan pelaporan.',
  },

  profile: {
    name: 'Muhammad Reza Pahlevi',
    shortName: 'Reza Pahlevi',
    status: 'Terbuka untuk peluang di bidang data',
    greeting: 'Halo, saya',
    headline: 'Lulusan S1 Sistem Informasi, Universitas Amikom Purwokerto.',
    tagline: 'Mengolah data mentah menjadi insight yang membantu keputusan bisnis.',
    location: 'Purwokerto, Banyumas',
    photo: '',
    cvUrl: '',
  },

  about: {
    title: 'Tentang saya',
    body:
      'Lulusan S1 Sistem Informasi (IPK 3,74) dengan pengalaman profesional di bidang pengolahan data, otomatisasi pelaporan operasional, pemodelan machine learning, serta pengelolaan data inventaris. Memiliki minat yang kuat di bidang data khususnya analisis data, data science, dan data engineering untuk mengolah data mentah menjadi insight maupun sistem data yang mendukung keputusan bisnis.\n\nBerpengalaman menggunakan Python, SQL, Excel, Pentaho, dan Looker dalam alur kerja pengolahan, analisis, serta visualisasi data.',
  },

  education: {
    title: 'Pendidikan',
    items: [
      {
        id: 'e1',
        school: 'Universitas Amikom Purwokerto',
        degree: 'S1 Sistem Informasi',
        gpa: 'IPK 3,74 / 4,00',
        period: 'September 2022 – April 2026',
      },
    ],
  },

  skills: {
    title: 'Keahlian',
    items: [
      { id: 's1', name: 'Python', icon: 'python' },
      { id: 's2', name: 'SQL', icon: '' },
      { id: 's3', name: 'PostgreSQL', icon: 'postgresql' },
      { id: 's4', name: 'Excel', icon: 'microsoftexcel' },
      { id: 's5', name: 'Pentaho', icon: '' },
      { id: 's6', name: 'Looker', icon: 'looker' },
      { id: 's7', name: 'TensorFlow', icon: 'tensorflow' },
      { id: 's8', name: 'Keras', icon: 'keras' },
      { id: 's9', name: 'Machine Learning', icon: '' },
      { id: 's10', name: 'Deep Learning', icon: '' },
      { id: 's11', name: 'Time Series', icon: '' },
      { id: 's12', name: 'Data Visualization', icon: '' },
      { id: 's13', name: 'Linux', icon: 'linux' },
    ],
  },

  experience: {
    title: 'Pengalaman',
    items: [
      {
        id: 'x1',
        type: 'Pekerjaan',
        role: 'Junior Report Development',
        org: 'PT Rekatama Digdaya Solusi',
        place: 'Penempatan di Lucky Textile Group',
        period: 'April 2026 – Juli 2026',
        points: [
          'Mengelola basis data staging PostgreSQL dan mengoptimalkan kueri SQL untuk otomatisasi pengolahan data operasional.',
          'Menyusun dasbor laporan KPI operasional untuk industri manufaktur.',
          'Melakukan UAT, debugging, dan dokumentasi teknis, serta melaporkan progres ke manajemen.',
        ],
      },
      {
        id: 'x2',
        type: 'Magang',
        role: 'Data Scientist Intern',
        org: 'PT Azki Inovasi Nusantara',
        place: '',
        period: 'Februari 2025 – Juli 2025',
        points: [
          'Mengembangkan model machine learning untuk analisis prediktif, proyeksi tren, dan klasifikasi data bisnis.',
          'Membersihkan dan menganalisis data mentah skala besar, lalu menyajikannya dalam visualisasi laporan.',
        ],
      },
      {
        id: 'x3',
        type: 'Organisasi',
        role: 'Sekretaris',
        org: 'UKM Olahraga Cabang Merpati Putih',
        place: '',
        period: 'Oktober 2022 – Juli 2024',
        points: ['Mengelola dokumen, surat-menyurat, arsip keanggotaan, dan laporan kegiatan organisasi.'],
      },
    ],
  },

  projects: {
    title: 'Proyek',
    desc: 'Klik sebuah foto untuk melihat detailnya.',
    items: [
      {
        id: 'p1',
        title: 'Deteksi Fraktur Tulang pada Citra X-Ray',
        category: 'Deep learning',
        description:
          'Klasifikasi citra X-ray (fractured / not fractured) pada 10.563 citra memakai transfer learning EfficientNetB0, augmentasi data, dan fine-tuning dengan TensorFlow/Keras.',
        metrics: ['Akurasi 96,4%', 'Recall 98%'],
        image: '',
        link: 'https://drive.google.com/drive/folders/1OEC3Am5xR4dDa2XsCsKBTT0FUm_aqW8Z?usp=sharing',
      },
      {
        id: 'p2',
        title: 'Klasifikasi Rambu Lalu Lintas dengan CNN',
        category: 'Deep learning',
        description:
          'CNN yang dilatih dari awal pada 34.799 citra untuk mengenali 43 jenis rambu (German Traffic Sign Dataset), dengan Dropout, L2 regularization, Batch Normalization, dan augmentasi data.',
        metrics: ['Akurasi 96,46%'],
        image: '',
        link: 'https://drive.google.com/drive/folders/1JylYNslDkzgZftARz8s6WGdt0RHT7ZJg?usp=drive_link',
      },
      {
        id: 'p3',
        title: 'Deteksi Malaria dari Citra Sel Darah',
        category: 'Deep learning',
        description:
          'Perbandingan CNN kustom dan transfer learning VGG16 pada 27.558 citra sel darah dengan TensorFlow/Keras. CNN kustom unggul dibanding VGG16.',
        metrics: ['Akurasi 95% (CNN)', 'Akurasi 92% (VGG16)'],
        image: '',
        link: 'https://drive.google.com/drive/folders/1IAYKhem_HKgB2Uewgng8sRxT7kto3GkD?usp=drive_link',
      },
      {
        id: 'p4',
        title: 'Prediksi Emisi CO₂ Kendaraan',
        category: 'Regresi dan forecasting',
        description:
          'Model Linear Regression pada 6.282 data kendaraan (CO2 Emissions Canada), dengan pembersihan data, penanganan outlier, feature engineering konsumsi bahan bakar untuk menurunkan VIF, dan one-hot encoding.',
        metrics: ['R²\u00a00,99', 'MAE 3,32 g/km'],
        image: '',
        link: 'https://drive.google.com/drive/folders/1Qn5KuQ9wDdcXAaxURPVY3ofX8wjovw4v?usp=drive_link',
      },
      {
        id: 'p5',
        title: 'Forecasting Konsumsi Energi Blower',
        category: 'Regresi dan forecasting',
        description:
          'Peramalan konsumsi listrik blower per jam dari 3.606 data transaksi, dengan uji stasioneritas (ADF), analisis ACF/PACF, dan tuning orde ARIMA memakai statsmodels.',
        metrics: ['MAPE 38,18% → 9,70%'],
        image: '',
        link: 'https://drive.google.com/drive/folders/1YRIAxAjkvF6qqjYFL2RQUs946whYjkh1?usp=drive_link',
      },
    ],
  },

  contact: {
    title: 'Ada proyek atau peluang untuk didiskusikan? Mari terhubung.',
    desc: 'Kirim pesan, saya usahakan membalas dalam beberapa hari.',
    email: 'rezam.pahlevi963@gmail.com',
    whatsapp: '',
    linkedin: 'linkedin.com/in/rezam-pahlev1',
    github: '',
    kaggle: '',
    instagram: '',
  },
};
