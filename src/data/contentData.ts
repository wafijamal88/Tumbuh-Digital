import {
  ServiceItem,
  ProblemItem,
  AdvantageItem,
  ProcessStep,
  IndustryItem,
  PricingPackage,
  CaseStudy,
  Testimonial,
  FaqItem
} from '../types';

export const WHATSAPP_NUMBER = '60105137066';
export const WHATSAPP_DISPLAY = '+60 10-513 7066';
export const EMAIL_ADDRESS = 'hello@tumbuhdigital.my';
export const LOCATION_ADDRESS = 'Level 18, Menara Binjai, KLCC, 50450 Kuala Lumpur';
export const OPERATING_HOURS = 'Isnin – Jumaat (9:00 AM – 6:00 PM)';

export const getWhatsAppLink = (customText?: string) => {
  const text = customText || 'Halo Tumbuh Digital, saya berminat untuk mendapatkan sesi konsultasi percuma pengiklanan digital.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const PROBLEMS_DATA: ProblemItem[] = [
  {
    id: 1,
    icon: 'MessageSquareX',
    title: 'Iklan Berjalan Tetapi Kurang Pertanyaan',
    description: 'Sudah membelanjakan bajet harian tetapi peti mesej WhatsApp atau borang prospek masih sepi tanpa sebarang respon.'
  },
  {
    id: 2,
    icon: 'TrendingUp',
    title: 'Kos Iklan Semakin Tinggi (CPL Naik)',
    description: 'Kos setiap prospek (CPL) dan kos setiap klik (CPC) melonjak naik berbanding bulan-bulan sebelumnya tanpa sebab jelas.'
  },
  {
    id: 3,
    icon: 'UserX',
    title: 'Tidak Pasti Audiens Yang Sesuai',
    description: 'Tersasar menetapkan sasaran umur, lokasi, minat (interests) atau kata kunci sehingga iklan dipaparkan kepada mereka yang salah.'
  },
  {
    id: 4,
    icon: 'ShoppingBag',
    title: 'Ramai Bertanya Tetapi Tidak Membeli',
    description: 'Menerima trafik dan mesej tetapi tiada jualan terhasil kerana ketiadaan funnel susulan atau landing page yang berkesan.'
  },
  {
    id: 5,
    icon: 'ActivitySquare',
    title: 'Tiada Conversion Tracking',
    description: 'Tiada Meta Pixel, Google Tag Manager atau Google Analytics yang dipasang untuk menjejak tindakan sebenar pengunjung.'
  },
  {
    id: 6,
    icon: 'FileText',
    title: 'Tidak Tahu Cara Membaca Laporan Iklan',
    description: 'Bingung dengan terma teknikal seperti CTR, CPM, ROAS, CPA dan tidak tahu bahagian mana yang perlu dioptimumkan.'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fb-ig-ads',
    icon: 'Share2',
    title: 'Pengurusan Facebook & Instagram Ads',
    shortDesc: 'Kempen untuk meningkatkan pertanyaan WhatsApp, mendapatkan prospek, mempromosikan produk dan membina kesedaran jenama.',
    fullDesc: 'Kami merancang dan menguruskan kempen Facebook & Instagram Ads secara komprehensif. Bermula daripada kajian perwatakan pelanggan (buyer persona), penyediaan struktur kempen custom, hingga retargeting audiens berniat tinggi.',
    features: [
      'Penyasaran Audiens Minat & Lookalike',
      'Kempen Trafik WhatsApp & Lead Form',
      'Strategi Visual Video & Gambar Iklan',
      'Retargeting Pengunjung & Engagement',
      'Pengurusan Bajet Harian & Bid'
    ]
  },
  {
    id: 'google-search-ads',
    icon: 'Search',
    title: 'Pengurusan Google Search & Display Ads',
    shortDesc: 'Paparkan bisnes anda kepada pengguna yang sedang aktif mencari produk atau servis berkaitan di enjin carian Google.',
    fullDesc: 'Tangkap pembeli yang sedia membeli (high-intent buyers) pada waktu mereka mencari penyelesaian di Google Search. Kami juga memaparkan iklan banner visual di rangkaian Google Display Network untuk membina ingatan jenama.',
    features: [
      'Kajian Kata Kunci (High-Intent Keywords)',
      'Penulisan Iklan Text Ads High-CTR',
      'Pengurusan Negative Keywords',
      'Pengurusan Google Display Network',
      'Optimasi Quality Score & Bidding'
    ]
  },
  {
    id: 'digital-strategy',
    icon: 'Compass',
    title: 'Strategi Pemasaran Digital',
    shortDesc: 'Perancangan objektif, audiens, bajet, funnel pemasaran dan mesej iklan berasaskan keperluan sebenar bisnes.',
    fullDesc: 'Bukan sekadar menjalankan iklan, kami membina blueprints pemasaran digital yang jelas dari awareness, consideration hingga conversion untuk memastikan setiap ringgit iklan memberikan pulangan berbaloi.',
    features: [
      'Analisis Funnel Pemasaran',
      'Perancangan Bajet & KPI Kempen',
      'Kajian Pesaing & Posisi Pasaran',
      'Panduan Mesej Penjualan (Copywriting)',
      'Sesi Strategi & Perbincangan Berkala'
    ]
  },
  {
    id: 'conversion-tracking',
    icon: 'Target',
    title: 'Pemasangan Conversion Tracking',
    shortDesc: 'Pemasangan Meta Pixel, Google Analytics (GA4) dan Event Tracking untuk mengukur tindakan penting pelanggan.',
    fullDesc: 'Pastikan akaun iklan anda mendapat data tepat. Kami memasang Meta Pixel, Conversion API (CAPI), Google Analytics 4, dan Google Tag Manager supaya mesin pembelajaran AI platform iklan dapat dioptimumkan sepenuhnya.',
    features: [
      'Pemasangan Meta Pixel & CAPI',
      'Konfigurasi Google Analytics 4 (GA4)',
      'Setup Google Tag Manager (GTM)',
      'Penjejakan Klik WhatsApp & Form Submit',
      'Audit & Pembaikan Ralat Tracking'
    ]
  },
  {
    id: 'landing-page',
    icon: 'Layout',
    title: 'Penyediaan Landing Page Iklan',
    shortDesc: 'Penyediaan landing page yang fokus kepada conversion, mudah dipahami, pantas dan mempunyai CTA yang jelas.',
    fullDesc: 'Landing page yang perlahan atau mengelirukan akan membunuh iklan anda. Kami membina landing page khas untuk pengiklanan yang responsif di telefon bimbit, mempunyai copywriting persuasif dan struktur panggilan bertindak (CTA) berkesan.',
    features: [
      'Reka Bentuk Responsif Telefon & Desktop',
      'Copywriting Fokus Menukar Prospek',
      'Integrasi WhatsApp & Borang Direct',
      'Masa Muat Naik Pantas (<2 Saat)',
      'Susunan Layout Berasaskan UX Conversion'
    ]
  },
  {
    id: 'analytics-reporting',
    icon: 'BarChart3',
    title: 'Analisis & Laporan Prestasi Kempen',
    shortDesc: 'Laporan berkala yang menunjukkan jumlah perbelanjaan, prospek, kos setiap hasil dan cadangan penambahbaikan.',
    fullDesc: 'Telus dan mudah difahami. Setiap bulan (atau minggu), kami menyediakan laporan prestasi ringkas tanpa terma yang mengelirukan supaya anda sentiasa tahu perkembangan bajet dan pulangan pelaburan iklan anda.',
    features: [
      'Laporan Prestasi Berkala (Telus)',
      'Metrik Utama: CPL, CPC, CTR & ROAS',
      'Analisis Prestasi Visual Iklan',
      'Cadangan Penambahbaikan Strategi',
      'Sesi Perbincangan Semakan Bulanan'
    ]
  }
];

export const ADVANTAGES_DATA: AdvantageItem[] = [
  {
    icon: 'Target',
    title: 'Strategi Mengikut Objektif Bisnes',
    description: 'Setiap kempen dibina mengikut model perniagaan dan margin keuntungan anda, bukan sekadar formula generik.'
  },
  {
    icon: 'Clock',
    title: 'Kempen Dipantau Secara Berkala',
    description: 'Pasukan kami menyemak akaun iklan anda secara harian untuk memastikan bajet dibelanjakan dengan efisien.'
  },
  {
    icon: 'LineChart',
    title: 'Keputusan Berdasarkan Data Sebenar',
    description: 'Ujian AB visual dan penyesuaian audiens dibuat berpandukan metrik data sahih dari Pixel dan Analytics.'
  },
  {
    icon: 'FileCheck',
    title: 'Laporan Telus & Mudah Difahami',
    description: 'Tiada istilah mengelirukan. Anda mendapat ringkasan prospek, kos per prospek dan keputusan jualan yang nyata.'
  },
  {
    icon: 'Headphones',
    title: 'Sokongan Dan Konsultasi Responsif',
    description: 'Saluran komunikasi mudah melalui WhatsApp bersama akaun pengurus dedicated untuk bantuan pantas.'
  },
  {
    icon: 'Filter',
    title: 'Fokus Kepada Prospek Berkualiti',
    description: 'Bukan sekadar mengejar angka klik murah, kami menumpukan strategi untuk menarik prospek berniat membeli.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Perbincangan Initial',
    description: 'Sesi ramah mesra untuk memahami bisnes, tawaran produk, margin, pelanggan sasaran dan objektif anda.',
    details: 'Kami meneliti siapakah pembeli ideal anda dan apakah sasaran jualan bulanan yang ingin dicapai.'
  },
  {
    number: '02',
    title: 'Audit Akaun & Assets',
    description: 'Pemeriksaan akaun iklan sedia ada, landing page, persediaan Pixel dan kualiti visual yang digunakan.',
    details: 'Mengenal pasti punca kebocoran bajet atau masalah tracking sebelum memulakan kempen baharu.'
  },
  {
    number: '03',
    title: 'Perancangan Strategi',
    description: 'Menentukan platform sesuai (Facebook vs Google), struktur kempen, penentuan bajet dan sudut mesej iklan.',
    details: 'Membina corong pemasaran (funnel) yang menghubungkan iklan terus kepada perbualan WhatsApp atau landing page.'
  },
  {
    number: '04',
    title: 'Persediaan Technical & Bahan',
    description: 'Pemasangan Pixel, Analytics, penyediaan copywriting persuasif, visual iklan dan landing page.',
    details: 'Memastikan seluruh infrastruktur pemasaran sedia menukar pelawat menjadi prospek sebelum iklan dilancarkan.'
  },
  {
    number: '05',
    title: 'Pelancaran Kempen',
    description: 'Memulakan penyiaran iklan secara rasmi dan memantau prestasi fasa awal pengumpulan data.',
    details: 'Memastikan kempen lulus semakan platform dan mula mengumpul data respon pelanggan awal.'
  },
  {
    number: '06',
    title: 'Pemantauan & Optimasi',
    description: 'Memutarkan iklan terbaik, menutup iklan kurang berkesan, memangkas kos CPL dan meningkatkan volume prospek.',
    details: 'Mengoptimumkan kempen berterusan dan membekalkan laporan prestasi berkala secara berkala.'
  }
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  { icon: 'Stethoscope', name: 'Klinik & Pusat Rawatan' },
  { icon: 'GraduationCap', name: 'Pendidikan & Tadika' },
  { icon: 'Building2', name: 'Hartanah & Pemaju' },
  { icon: 'Car', name: 'Automotif & Servis Kereta' },
  { icon: 'Home', name: 'Homestay & Pelancongan' },
  { icon: 'Briefcase', name: 'Servis Profesional (Peguam/Akauntan)' },
  { icon: 'Utensils', name: 'Makanan & Minuman (F&B)' },
  { icon: 'MapPin', name: 'Perniagaan Tempatan & Kedai' },
  { icon: 'ShoppingBag', name: 'E-dagang & Brand Fizikal' },
  { icon: 'Sparkles', name: 'Kecantikan & Penjagaan Diri' }
];

export const PACKAGES_DATA: PricingPackage[] = [
  {
    id: 'pakej-asas',
    name: 'Pakej Asas',
    tagline: 'Sesuai untuk bisnes yang baru mahu bermula menguji pasaran digital.',
    features: [
      '1 Platform Pengiklanan (Facebook atau Google Ads)',
      'Setup & Pemilihan Audiens / Kata Kunci',
      'Penyediaan Copywriting Iklan',
      'Setup Basic Pixel / Tracking',
      'Pemantauan Kempen Berkala',
      'Laporan Prestasi Bulanan',
      'Sokongan WhatsApp'
    ],
    priceLabel: 'Hubungi Kami',
    waMessage: 'Halo Tumbuh Digital, saya berminat untuk bertanyakan maklumat lanjut mengenai Pakej Asas.'
  },
  {
    id: 'pakej-pertumbuhan',
    name: 'Pakej Pertumbuhan',
    tagline: 'Pilihan paling popular untuk bisnes yang mahu mengembangkan skala prospek.',
    isPopular: true,
    features: [
      'Facebook Ads & Instagram Ads ATAU Google Ads',
      'Pengurusan Beberapa Kempen Serentak',
      'Strategi Funnel Pemasaran Lengkap',
      'Pemasangan Conversion Tracking & Meta Pixel',
      'Penulisan Copywriting & Cadangan Visual',
      'Optimasi Kempen Secara Harian',
      'Laporan Prestasi Berkala',
      'Sesi Konsultasi Strategi Pemasaran'
    ],
    priceLabel: 'Hubungi Kami',
    waMessage: 'Halo Tumbuh Digital, saya berminat untuk bertanyakan maklumat lanjut mengenai Pakej Pertumbuhan (Paling Popular).'
  },
  {
    id: 'pakej-prestasi',
    name: 'Pakej Prestasi',
    tagline: 'Sesuai untuk bisnes matang yang mahu penguasaan pasaran menyeluruh.',
    features: [
      'Facebook Ads, Instagram Ads & Google Ads (Omnichannel)',
      'Struktur Kempen Lengkap (Cold, Warm, Retargeting)',
      'Retargeting Multi-Platform',
      'Pemasangan Meta CAPI & GA4 Custom Tracking',
      'Review & Audit Landing Page Berterusan',
      'Ujian Variasi Copywriting & Visual (A/B Testing)',
      'Optimasi Intensif Harian',
      'Laporan Lanjutan & Analytics Dashboard',
      'Sesi Strategi Berkala Dedicated'
    ],
    priceLabel: 'Harga Mengikut Keperluan',
    waMessage: 'Halo Tumbuh Digital, saya berminat untuk bertanyakan maklumat lanjut mengenai Pakej Prestasi.'
  }
];

export const PORTFOLIO_DATA: CaseStudy[] = [
  {
    id: 'portfolio-1',
    industry: 'Klinik Pergigian & Estetik',
    objective: 'Mendapatkan Pertanyaan Temujanji WhatsApp',
    platforms: ['Facebook Ads', 'Instagram Ads'],
    duration: '3 Bulan',
    totalLeads: '420+ Pertanyaan',
    costPerLead: 'RM 6.80',
    summary: 'Menggunakan kempen FB Lead Ads & WhatsApp direct dengan copywriting penyelesaian masalah gigi kuning dan gusi.',
    roas: '5.4x ROAS'
  },
  {
    id: 'portfolio-2',
    industry: 'Servis Pemasangan Vinyl Flooring',
    objective: 'Carian Prospek Berniat Tinggi (High Intent)',
    platforms: ['Google Search Ads'],
    duration: '2 Bulan',
    totalLeads: '280+ Prospek Sebut Harga',
    costPerLead: 'RM 12.50',
    summary: 'Memintas kata kunci berniat tinggi seperti "servis pasang vinyl lantai KL" & menyasarkan pemilik rumah baharu.',
    roas: '7.2x ROAS'
  },
  {
    id: 'portfolio-3',
    industry: 'Homestay & Chalet Pelancongan',
    objective: 'Tempahan Bilik Hujung Minggu',
    platforms: ['Facebook Ads', 'Google Ads'],
    duration: '4 Bulan',
    totalLeads: '650+ Tempahan WhatsApp',
    costPerLead: 'RM 4.20',
    summary: 'Mengkombinasikan iklan video suasana homestay di IG Reel & penjejakan carian kata kunci lokasi homestay di Google.',
    roas: '8.1x ROAS'
  },
  {
    id: 'portfolio-4',
    industry: 'Pusat Tuisyen & Kelas Bimbingan',
    objective: 'Pendaftaran Pelajar Baharu Fasa Persekolahan',
    platforms: ['Facebook Ads', 'Instagram Ads'],
    duration: '1 Bulan',
    totalLeads: '310+ Borang Pendaftaran Ibu Bapa',
    costPerLead: 'RM 8.40',
    summary: 'Strategi sasaran umur ibu bapa 30-50 tahun dengan tawaran kelas percubaan percuma & e-brochure.',
    roas: '4.8x ROAS'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Dato\' Azman Rahman',
    company: 'Syariqat Hartanah Utama',
    role: 'Pengarah Urusan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Sebelum ini kami guna butang boost sahaja. Selepas bekerjasama dengan Tumbuh Digital, susunan kempen lebih tersusun dan prospek rumah yang masuk memang betul-betul berniat nak beli.'
  },
  {
    id: 'testi-2',
    name: 'Puan Sarah Nadiah',
    company: 'Klinik Pergigian Estetik',
    role: 'Pengasas & Doktor Utama',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Alhamdulillah, dalam masa 2 bulan sahaja perkhidmatan pemutihan gigi kami menerima pertanyaan tidak putus-putus. Laporan bulanan mereka sangat telus dan mudah difahami.'
  },
  {
    id: 'testi-3',
    name: 'Encik Khairul Nizam',
    company: 'Syarikat Servis Aircond & Elektrik',
    role: 'Pemilik Bisnes',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Google Search Ads yang diuruskan Tumbuh Digital sangat padu. Setiap hari sekurang-kurangnya 5-10 panggilan untuk servis aircond masuk di sekitar kawasan Klang Valley.'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 1,
    category: 'Bajet',
    question: 'Berapakah bajet minimum untuk menjalankan iklan?',
    answer: 'Kami mencadangkan bajet iklan minimum serendah RM30 hingga RM50 sehari (sekitar RM900 – RM1,500 sebulan) untuk platform Facebook Ads atau Google Ads. Bajet ini membolehkan platform pengiklanan mengumpul data yang mencukupi untuk proses pemantauan dan optimasi.'
  },
  {
    id: 2,
    category: 'Bajet',
    question: 'Adakah caj servis termasuk bajet iklan?',
    answer: 'Tidak. Caj pengurusan Tumbuh Digital adalah berasingan daripada bajet pengiklanan. Bajet pengiklanan dibayar secara terus kepada platform pengiklanan (Meta / Google) menggunakan kad kredit/debit akaun anda sendiri.'
  },
  {
    id: 3,
    category: 'Platform',
    question: 'Facebook Ads atau Google Ads yang lebih sesuai untuk bisnes saya?',
    answer: 'Secara umumnya, Google Ads sangat sesuai jika pelanggan sedia ada sedang aktif mencari produk/servis anda di Google (contoh: servis paip, klinik, peguam, homestay). Manakala Facebook/Instagram Ads sangat sesuai untuk membina kesedaran, mempromosikan visual produk (contoh: pakaian, makanan, suplemen) serta mendapatkan pertanyaan direct ke WhatsApp.'
  },
  {
    id: 4,
    category: 'Hasil',
    question: 'Berapa lama sebelum iklan menunjukkan hasil?',
    answer: 'Hasil awal seperti peningkatan trafik dan pertanyaan biasanya boleh dilihat seawal 3 hingga 7 hari selepas kempen dilancarkan. Walau bagaimanapun, fasa penstabilan dan optimasi penuh lazimnya mengambil masa 2 hingga 4 minggu untuk mencapai kos prospek (CPL) yang paling efisien.'
  },
  {
    id: 5,
    category: 'Persediaan',
    question: 'Adakah Tumbuh Digital menyediakan bahan iklan?',
    answer: 'Ya, pasukan kami akan membantu menyediakan copywriting (penulisan ayat iklan) dan cadangan susunan visual. Untuk gambar atau video produk/servis fizikal, pihak klien akan membekalkan bahan mentah dan kami akan mengolahnya mengikut format terbaik pengiklanan.'
  },
  {
    id: 6,
    category: 'Tracking',
    question: 'Bolehkah Tumbuh Digital membantu memasang tracking?',
    answer: 'Ya, pasti! Pemasangan Meta Pixel, Conversion API (CAPI), Google Analytics 4 (GA4), dan Google Tag Manager (GTM) sudah termasuk dalam liputan servis kami untuk memastikan setiap konversi dapat dijejak dengan tepat.'
  },
  {
    id: 7,
    category: 'Laporan',
    question: 'Adakah saya akan menerima laporan prestasi kempen?',
    answer: 'Ya. Kami membekalkan laporan prestasi secara berkala (bulanan/mingguan) yang mengandungi metrik penting seperti jumlah perbelanjaan, jumlah prospek, kos setiap prospek (CPL), dan cadangan penambahbaikan untuk fasa seterusnya.'
  },
  {
    id: 8,
    category: 'Hasil',
    question: 'Adakah hasil jualan dijamin?',
    answer: 'Secara telus, tidak ada agensi yang boleh menjamin angka jualan 100% kerana pulangan jualan akhir bergantung kepada faktor luaran seperti kualiti produk, daya saing harga, tawaran pasaran, dan kepantasan pasukan jualan anda menutup prospek (closing rate). Kami menjamin pengurusan kempen pengiklanan yang terancang, penyasaran berkesan, pemantauan telus dan penjejakan data yang tepat.'
  },
  {
    id: 9,
    category: 'Akaun',
    question: 'Siapakah yang memiliki akaun pengiklanan?',
    answer: 'Semua akaun pengiklanan (Meta Ads Manager, Google Ads, Pixel, GA4) adalah milik penuh anda. Tumbuh Digital hanya mengakses akaun anda sebagai pengurus (partner/agency access). Anda mempunyai kawalan penuh ke atas akaun anda setiap masa.'
  },
  {
    id: 10,
    category: 'Proses',
    question: 'Bagaimanakah saya boleh bermula?',
    answer: 'Langkah pertama sangat mudah! Klik butang "Konsultasi Percuma" atau isi borang permohonan di website ini. Pasukan Tumbuh Digital akan menghubungi anda menerusi WhatsApp untuk menjadualkan sesi perbincangan awal secara percuma.'
  }
];
