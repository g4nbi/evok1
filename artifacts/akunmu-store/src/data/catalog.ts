export type Category = 'Film & TV' | 'Musik' | 'Produktivitas' | 'Kreativitas' | 'Bundling';

export type PackageOption = {
  name: string;
  price: number;
  cadence: string;
  members: number;
  access: string;
  note?: string;
};

export type Product = {
  id: string;
  service: string;
  category: Category;
  short: string;
  description: string;
  accent: string;
  badge?: string;
  packages: PackageOption[];
};

export const catalog: Product[] = [
  {
    id: 'netflix',
    service: 'Netflix',
    category: 'Film & TV',
    short: 'Film, series, dan tayangan favorit.',
    description: 'Profil pribadi dengan PIN berbeda. Satu grup diisi sesuai kapasitas paket, tanpa rebutan akses.',
    accent: 'NF',
    badge: 'Paling dicari',
    packages: [
      { name: '1 Perangkat', price: 47500, cadence: 'per bulan', members: 5, access: '1 member dalam 1 grup' },
      { name: '2 Perangkat', price: 95000, cadence: 'per bulan', members: 2, access: '2 member dalam 1 grup' },
      { name: '5 Perangkat', price: 195000, cadence: 'per bulan', members: 1, access: '1 member dalam 1 grup' },
    ],
  },
  {
    id: 'spotify-premium',
    service: 'Spotify Premium',
    category: 'Musik',
    short: 'Musik tanpa iklan, kapan saja.',
    description: 'Pilih User Reguler untuk akses patungan atau User Host untuk akun Spotify yang disediakan Akunmu.',
    accent: 'SP',
    packages: [
      { name: 'User Reguler', price: 43300, cadence: 'per bulan', members: 3, access: 'Premium Group' },
      { name: 'Promo 3 & 6 Bulan', price: 43334, cadence: 'per bulan', members: 3, access: 'Premium Group', note: 'Harga promo' },
      { name: 'Promo 12 Bulan', price: 43417, cadence: 'per bulan', members: 3, access: 'Premium Group', note: 'Harga promo' },
      { name: 'User Host', price: 35113, cadence: 'per bulan', members: 3, access: 'Akun disediakan admin' },
    ],
  },
  {
    id: 'spotify-platinum',
    service: 'Spotify Platinum',
    category: 'Musik',
    short: 'Premium Platinum untuk rutinitas audio.',
    description: 'Pilihan Reguler atau User Host. User Host wajib berlangganan minimum 3 bulan.',
    accent: 'SP',
    packages: [
      { name: 'Reguler', price: 48000, cadence: 'per bulan', members: 3, access: 'Premium Platinum' },
      { name: 'User Host', price: 39967, cadence: 'per bulan', members: 3, access: 'Akun disediakan admin', note: 'Minimum 3 bulan' },
    ],
  },
  {
    id: 'capcut',
    service: 'CapCut Pro',
    category: 'Kreativitas',
    short: 'Edit video lebih cepat dan lengkap.',
    description: 'Akses Premium dengan akun bersama atau scan barcode admin. Kapasitas mengikuti device paket.',
    accent: 'CC',
    packages: [
      { name: 'Bulanan Desktop', price: 54500, cadence: 'per bulan', members: 3, access: 'Maks. 3 device' },
      { name: 'Tahunan Desktop', price: 399000, cadence: 'per tahun', members: 3, access: 'Maks. 3 device' },
      { name: 'Bulanan Mobile', price: 86500, cadence: 'per bulan', members: 2, access: 'Maks. 2 device' },
      { name: 'Tahunan Mobile', price: 567000, cadence: 'per tahun', members: 2, access: 'Maks. 2 device' },
    ],
  },
  {
    id: 'disney-hotstar',
    service: 'Disney+ Hotstar',
    category: 'Film & TV',
    short: 'Koleksi Disney, Marvel, dan lainnya.',
    description: 'Paket hiburan terjangkau untuk nonton bersama dalam grup yang tertata.',
    accent: 'DH',
    packages: [
      { name: '1 Bulan', price: 36000, cadence: 'per bulan', members: 3, access: 'Premium Group' },
      { name: '12 Bulan', price: 24416, cadence: 'per bulan', members: 3, access: 'Premium Group', note: 'Komitmen 12 bulan' },
    ],
  },
  {
    id: 'chatgpt',
    service: 'ChatGPT Plus',
    category: 'Produktivitas',
    short: 'Partner berpikir untuk kerja dan belajar.',
    description: 'Akses ChatGPT Plus dalam grup kecil dengan profil yang jelas.',
    accent: 'AI',
    packages: [{ name: '1 Perangkat', price: 79900, cadence: 'per bulan', members: 5, access: '1 device per member' }],
  },
  {
    id: 'apple-one',
    service: 'Apple One',
    category: 'Produktivitas',
    short: 'Satu paket untuk ekosistem Apple.',
    description: 'Apple ID diaktivasi di perangkat Apple, lalu host melakukan setup dan mengundang member.',
    accent: 'A1',
    packages: [
      { name: 'Reguler Bulanan', price: 46000, cadence: 'per bulan', members: 5, access: 'Apple One Family' },
      { name: 'Host Bulanan', price: 39800, cadence: 'per bulan', members: 5, access: 'Apple One Family', note: 'Untuk Host' },
    ],
  },
  {
    id: 'apple-premier',
    service: 'Apple One Premier',
    category: 'Produktivitas',
    short: 'Apple One dengan benefit Premier.',
    description: 'Aktivasi Apple ID melalui iPhone, iPad, atau Mac. Member bergabung lewat invitation.',
    accent: 'AP',
    packages: [
      { name: 'Bulanan Reguler', price: 69500, cadence: 'per bulan', members: 5, access: 'Apple One Premier' },
      { name: 'Bulanan Host', price: 63800, cadence: 'per bulan', members: 5, access: 'Apple One Premier', note: 'Untuk Host' },
    ],
  },
  {
    id: 'viu',
    service: 'Viu Premium',
    category: 'Film & TV',
    short: 'Drama Asia dan hiburan lokal.',
    description: 'Pilihan akses Viu Premium untuk tontonan harian yang ringan.',
    accent: 'VU',
    packages: [{ name: 'Bulanan', price: 27500, cadence: 'per bulan', members: 4, access: 'Premium Group' }],
  },
  {
    id: 'viu-plus',
    service: 'Viu Premium Plus',
    category: 'Film & TV',
    short: 'Koleksi Viu dengan benefit Plus.',
    description: 'Nikmati pengalaman Viu Premium Plus dalam grup terkelola.',
    accent: 'VP',
    packages: [{ name: 'Bulanan', price: 48000, cadence: 'per bulan', members: 4, access: 'Premium Group' }],
  },
  {
    id: 'nordvpn',
    service: 'NordVPN',
    category: 'Produktivitas',
    short: 'Privasi untuk aktivitas online.',
    description: 'Paket patungan berbentuk grup. Paket tahunan adalah Pre-Order dan menunggu grup penuh.',
    accent: 'NV',
    badge: 'Pre-Order tahunan',
    packages: [
      { name: 'Bulanan', price: 54500, cadence: 'per bulan', members: 6, access: 'Premium 1 bulan' },
      { name: 'Tahunan', price: 306000, cadence: 'per tahun', members: 6, access: 'Premium 1 bulan', note: 'Pre-Order sampai grup penuh' },
    ],
  },
  {
    id: 'crunchyroll',
    service: 'Crunchyroll',
    category: 'Film & TV',
    short: 'Anime baru, langsung tayang.',
    description: 'Akun Premium dengan kapasitas grup yang jelas dan harga bersahabat.',
    accent: 'CR',
    packages: [
      { name: 'Bulanan', price: 15000, cadence: 'per bulan', members: 4, access: 'Premium Group' },
      { name: 'Tahunan', price: 12500, cadence: 'per bulan', members: 4, access: 'Premium Group', note: 'Komitmen tahunan' },
    ],
  },
  {
    id: 'microsoft-365',
    service: 'Microsoft 365',
    category: 'Produktivitas',
    short: 'Word, Excel, dan kerja lebih rapi.',
    description: 'Paket produktivitas untuk kebutuhan sekolah, kerja, dan proyek pribadi.',
    accent: 'M3',
    packages: [{ name: 'Bulanan', price: 41000, cadence: 'per bulan', members: 5, access: 'Microsoft 365 Family' }],
  },
  {
    id: 'gemini',
    service: 'Google Gemini',
    category: 'Produktivitas',
    short: 'AI untuk ide, riset, dan kerja.',
    description: 'Akses Gemini dalam paket patungan dengan beberapa pilihan durasi.',
    accent: 'GM',
    packages: [
      { name: 'Bulanan', price: 76500, cadence: 'per bulan', members: 5, access: 'Premium Group' },
      { name: 'Bulanan Hemat', price: 75817, cadence: 'per bulan', members: 5, access: 'Premium Group', note: 'Harga hemat' },
      { name: 'Tahunan', price: 75317, cadence: 'per bulan', members: 5, access: 'Premium Group', note: 'Komitmen tahunan' },
    ],
  },
  {
    id: 'duolingo',
    service: 'Duolingo',
    category: 'Produktivitas',
    short: 'Belajar bahasa dengan ritme sendiri.',
    description: 'Akun Premium dengan host grup yang mengundang member untuk bergabung.',
    accent: 'DL',
    packages: [{ name: 'Tahunan', price: 41000, cadence: 'per bulan', members: 5, access: 'Premium Group' }],
  },
  {
    id: 'vision-plus',
    service: 'Vision+ Ultimate',
    category: 'Film & TV',
    short: 'TV dan streaming dalam satu akses.',
    description: 'Akses paket Ultimate untuk menemani tayangan lokal dan internasional.',
    accent: 'V+',
    packages: [{ name: '1 Perangkat', price: 25500, cadence: 'per bulan', members: 3, access: '1 device per member' }],
  },
  {
    id: 'prime-video',
    service: 'Prime Video',
    category: 'Film & TV',
    short: 'Film pilihan dan serial eksklusif.',
    description: 'Paket streaming untuk watchlist yang tidak habis-habis.',
    accent: 'PV',
    packages: [{ name: 'Bulanan', price: 32500, cadence: 'per bulan', members: 3, access: 'Premium Group' }],
  },
  {
    id: 'google-one',
    service: 'Google One',
    category: 'Produktivitas',
    short: 'Ruang penyimpanan untuk semua file.',
    description: 'Pilih paket bulanan atau tahunan untuk ruang ekstra di ekosistem Google.',
    accent: 'G1',
    packages: [
      { name: 'Bulanan', price: 41000, cadence: 'per bulan', members: 5, access: 'Premium Group' },
      { name: 'Tahunan', price: 40000, cadence: 'per bulan', members: 5, access: 'Premium Group', note: 'Komitmen tahunan' },
    ],
  },
  {
    id: 'canva',
    service: 'Canva Pro',
    category: 'Kreativitas',
    short: 'Desain bagus tanpa mulai dari nol.',
    description: 'Akses Canva Premium selama 1 bulan. Pilih Host dengan akun yang disediakan atau Reguler dengan akun pribadi.',
    accent: 'CV',
    badge: 'Favorit kreator',
    packages: [
      { name: 'Bulanan Host', price: 73000, cadence: 'per bulan', members: 5, access: 'Akun disediakan tim', note: 'Jangan ubah data akun' },
      { name: 'Bulanan Reguler', price: 79500, cadence: 'per bulan', members: 5, access: 'Canva Teams' },
    ],
  },
  {
    id: 'max',
    service: 'Max',
    category: 'Film & TV',
    short: 'Series premium untuk malam panjang.',
    description: 'Paket streaming Max dengan pilihan masa akses bulanan atau tahunan.',
    accent: 'MX',
    packages: [
      { name: 'Bulanan', price: 39000, cadence: 'per bulan', members: 4, access: 'Premium Group' },
      { name: 'Tahunan', price: 39000, cadence: 'per bulan', members: 4, access: 'Premium Group', note: 'Komitmen tahunan' },
    ],
  },
  {
    id: 'wetv',
    service: 'WeTV',
    category: 'Film & TV',
    short: 'Drama Asia, variety show, dan film.',
    description: 'Akses Premium untuk tontonan Asia dalam grup yang lebih tenang.',
    accent: 'WT',
    packages: [{ name: 'Bulanan', price: 25000, cadence: 'per bulan', members: 3, access: 'Premium Group' }],
  },
  {
    id: 'iqiyi',
    service: 'iQIYI',
    category: 'Film & TV',
    short: 'Serial Asia dan tayangan eksklusif.',
    description: 'Paket Premium dengan akses yang mudah dipahami sejak awal.',
    accent: 'IQ',
    packages: [{ name: 'Bulanan', price: 19500, cadence: 'per bulan', members: 4, access: 'Premium Group' }],
  },
  {
    id: 'apple-music',
    service: 'Apple Music',
    category: 'Musik',
    short: 'Jutaan lagu, tanpa gangguan.',
    description: 'Akses Apple Music dalam grup Family dengan harga patungan.',
    accent: 'AM',
    packages: [{ name: 'Bulanan', price: 25000, cadence: 'per bulan', members: 5, access: 'Apple Music Family' }],
  },
  {
    id: 'zoom',
    service: 'Zoom Pro',
    category: 'Produktivitas',
    short: 'Meeting panjang tanpa terputus.',
    description: 'Untuk kelas, meeting, dan kolaborasi yang butuh ruang lebih lega.',
    accent: 'ZM',
    packages: [{ name: 'Bulanan', price: 68000, cadence: 'per bulan', members: 3, access: 'Zoom Pro' }],
  },
  {
    id: 'catchplay',
    service: 'CATCHPLAY',
    category: 'Film & TV',
    short: 'Film pilihan untuk penonton serius.',
    description: 'Akses streaming film premium dengan paket bulanan.',
    accent: 'CP',
    packages: [{ name: 'Bulanan', price: 25000, cadence: 'per bulan', members: 5, access: 'Premium Group' }],
  },
  {
    id: 'vidio',
    service: 'Vidio Premier',
    category: 'Film & TV',
    short: 'Tayangan lokal dan olahraga pilihan.',
    description: 'Paket Premier untuk menikmati konten Vidio dengan lebih nyaman.',
    accent: 'VD',
    packages: [{ name: 'Bulanan', price: 35000, cadence: 'per bulan', members: 2, access: 'Premium Group' }],
  },
  {
    id: 'youku',
    service: 'Youku',
    category: 'Film & TV',
    short: 'Drama Asia yang sedang hangat.',
    description: 'Streaming Youku Premium dalam grup yang kapasitasnya transparan.',
    accent: 'YK',
    packages: [{ name: 'Bulanan', price: 25000, cadence: 'per bulan', members: 5, access: 'Premium Group' }],
  },
  {
    id: 'spotify-netflix',
    service: 'Bundling Spotify x Netflix',
    category: 'Bundling',
    short: 'Dua langganan, satu checkout.',
    description: 'Promo bundling untuk kamu yang ingin audio dan streaming sekaligus.',
    accent: 'BH',
    badge: 'Hemat',
    packages: [{ name: 'Promo BH6K', price: 118500, cadence: 'per bulan', members: 5, access: 'Spotify + Netflix' }],
  },
  {
    id: 'disney-netflix',
    service: 'Bundling Disney x Netflix',
    category: 'Bundling',
    short: 'Koleksi tontonan untuk seisi grup.',
    description: 'Bundling dua layanan streaming populer dalam satu paket praktis.',
    accent: 'BH',
    badge: 'Hemat',
    packages: [{ name: 'Promo BH7K', price: 81500, cadence: 'per bulan', members: 5, access: 'Disney+ + Netflix' }],
  },
];

export const categories: Array<'Semua' | Category> = ['Semua', 'Film & TV', 'Musik', 'Produktivitas', 'Kreativitas', 'Bundling'];