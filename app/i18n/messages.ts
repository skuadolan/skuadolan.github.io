import type { Locale } from '~/utils/locale'

/** Teks antarmuka situs utama. `en` wajib punya bentuk yang sama persis dengan `id`. */
const id = {
  common: {
    joinDiscord: 'Gabung Discord',
    breadcrumb: 'Breadcrumb',
    skipToContent: 'Lewati ke konten',
    home: 'Beranda'
  },
  header: {
    mainNav: 'Menu utama',
    products: 'Produk',
    about: 'Tentang',
    home: 'SKUAD Production, ke beranda',
    switchLanguage: 'Ganti bahasa ke English',
    themeToDark: 'Ganti ke tema gelap',
    themeToLight: 'Ganti ke tema terang'
  },
  footer: {
    legalNav: 'Tautan legal',
    privacyTargetIn: 'Privasi TargetIn',
    deleteTargetIn: 'Hapus akun TargetIn'
  },
  pillars: {
    title: 'Tiga pilar',
    lead: 'Setiap produk lahir dari hobi anggotanya.',
    it: 'Aplikasi Android, website, dan tools yang menyelesaikan keresahan sehari-hari.',
    game: 'Game dan eksperimen interaktif dari anggota. Sedang disiapkan.',
    explorer: 'Jalan-jalan, konten kreator, dan merchandise. Masih rencana.'
  },
  values: {
    privacyTitle: 'Privasi dulu',
    privacyText: 'Data dipakai hanya untuk fitur produk. Akun bisa dihapus kapan saja.',
    openTitle: 'Dibangun terbuka',
    openText: 'Masukan dari komunitas masuk langsung ke tim lewat Discord.',
    planTitle: 'Rencana dulu',
    planText: 'Santai saat dolan, tertata saat berkarya: setiap produk dimulai dari rencana.',
    contactTitle: 'Kontak'
  },
  home: {
    seoTitle: 'SKUAD Production · Dari hobi, jadi karya',
    seoDescription: 'SKUAD (SKumpulan Arek Dolan) Production menaungi produk dari hobi anggotanya: aplikasi dan web, game, sampai konten jalan-jalan.',
    title: 'Dari hobi, jadi karya.',
    lead: 'SKUAD Production menaungi produk dari hobi anggotanya: aplikasi dan web, game, sampai konten jalan-jalan. Santai saat dolan, tertata saat berkarya.',
    seeProducts: 'Lihat produk',
    productsTitle: 'Produk',
    allProducts: 'Lihat semua produk',
    aboutMore: 'Selengkapnya tentang SKUAD'
  },
  product: {
    seeDetail: 'Lihat detail',
    privacy: 'Kebijakan privasi',
    deleteAccount: 'Hapus akun',
    nextTitle: 'Produk berikutnya',
    nextText: 'Sedang disiapkan. Ikuti kabarnya di Discord.'
  },
  productsPage: {
    seoTitle: 'Produk · SKUAD Production',
    seoDescription: 'Semua produk dari anggota SKUAD Production.',
    label: 'Produk',
    title: 'Produk SKUAD',
    lead: 'Semua produk dari anggota SKUAD, dari tiga pilar: IT, Game, dan Explorer.'
  },
  about: {
    seoTitle: 'Tentang · SKUAD Production',
    seoDescription: 'SKUAD = SKumpulan Arek Dolan. Cerita, tiga pilar, dan cara kami bekerja.',
    label: 'Tentang',
    title: 'SKUAD = SKumpulan Arek Dolan',
    lead: 'Berawal dari sekumpulan mahasiswa yang suka jalan-jalan, explore, dan bikin konten. Kini sebagian besar anggotanya berlatar IT, jadi SKUAD Production menaungi produk dari hobi masing-masing anggota.',
    logoTitle: 'Stik berkacamata',
    logoText: 'Stik game memakai kacamata ski berlensa lebar, warisan logo Skuad Dolan. Sisi kiri lensa berisi prompt terminal untuk IT dan Game, sisi kanan bukit hijau untuk Explorer. Senyumnya mengingatkan: berkarya tetap santai.',
    valuesTitle: 'Cara kami bekerja',
    contactTitle: 'Mau ngobrol atau gabung?',
    contactBefore: 'Email',
    contactAfter: 'atau mampir ke Discord.'
  },
  error: {
    notFoundTitle: 'Wah, nyasar nih.',
    notFoundText: 'Halaman yang kamu cari tidak ada atau sudah pindah.',
    serverTitle: 'Ada yang error.',
    serverText: 'Halaman ini sedang bermasalah. Coba lagi sebentar lagi.',
    backHome: 'Kembali ke beranda'
  },
  targetin: {
    categories: 'IT · Android · Keuangan',
    summary: 'Catat pemasukan dan pengeluaran, atur Free Budget harian, dan kejar target tabungan bersama keluarga.',
    status: 'Uji coba tertutup',
    pillar: 'Pilar IT',
    iconAlt: 'Ikon TargetIn',
    seoDescription: 'TargetIn, aplikasi keuangan keluarga untuk Android dari SKUAD Production.',
    heroLead: 'Aplikasi keuangan keluarga: catat transaksi, atur Free Budget harian, dan kejar target tabungan bersama.',
    requestAccess: 'Minta akses lewat Discord',
    sendEmail: 'Kirim email',
    featuresTitle: 'Yang bisa dilakukan',
    feature1Title: 'Catat uang masuk & keluar',
    feature1Text: 'Pemasukan dan pengeluaran tercatat rapi per dompet.',
    feature2Title: 'Free Budget harian',
    feature2Text: 'Tahu berapa yang masih aman dipakai hari ini.',
    feature3Title: 'Target bareng keluarga',
    feature3Text: 'Kejar target tabungan bersama anggota keluarga.',
    legalTitle: 'Privasi & akun',
    privacyCardText: 'Data apa yang dikumpulkan dan untuk apa.',
    deleteCardText: 'Cara menghapus akun dan data tersinkron.'
  }
}

export type Messages = typeof id

const en: Messages = {
  common: {
    joinDiscord: 'Join Discord',
    breadcrumb: 'Breadcrumb',
    skipToContent: 'Skip to content',
    home: 'Home'
  },
  header: {
    mainNav: 'Main menu',
    products: 'Products',
    about: 'About',
    home: 'SKUAD Production, go to home',
    switchLanguage: 'Ganti bahasa ke Bahasa Indonesia',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme'
  },
  footer: {
    legalNav: 'Legal links',
    privacyTargetIn: 'TargetIn privacy',
    deleteTargetIn: 'Delete TargetIn account'
  },
  pillars: {
    title: 'Three pillars',
    lead: 'Every product starts from a member’s hobby.',
    it: 'Android apps, websites, and tools that solve everyday frustrations.',
    game: 'Games and interactive experiments from members. Coming soon.',
    explorer: 'Travel, content creation, and merchandise. Still in planning.'
  },
  values: {
    privacyTitle: 'Privacy first',
    privacyText: 'Data is used only for product features. Accounts can be deleted at any time.',
    openTitle: 'Built in the open',
    openText: 'Community feedback reaches the team directly on Discord.',
    planTitle: 'Plan first',
    planText: 'Relaxed on the road, organized at work: every product starts with a plan.',
    contactTitle: 'Contact'
  },
  home: {
    seoTitle: 'SKUAD Production · From hobbies to real products',
    seoDescription: 'SKUAD (SKumpulan Arek Dolan) Production is home to products born from members’ hobbies: apps and web, games, and travel content.',
    title: 'From hobbies to real products.',
    lead: 'SKUAD Production is home to products born from our members’ hobbies: apps and web, games, and travel content. Relaxed on the road, organized at work.',
    seeProducts: 'See products',
    productsTitle: 'Products',
    allProducts: 'See all products',
    aboutMore: 'More about SKUAD'
  },
  product: {
    seeDetail: 'View details',
    privacy: 'Privacy policy',
    deleteAccount: 'Delete account',
    nextTitle: 'Next product',
    nextText: 'In the works. Follow along on Discord.'
  },
  productsPage: {
    seoTitle: 'Products · SKUAD Production',
    seoDescription: 'Every product made by SKUAD Production members.',
    label: 'Products',
    title: 'SKUAD products',
    lead: 'Every product from SKUAD members, across three pillars: IT, Game, and Explorer.'
  },
  about: {
    seoTitle: 'About · SKUAD Production',
    seoDescription: 'SKUAD = SKumpulan Arek Dolan. Our story, three pillars, and how we work.',
    label: 'About',
    title: 'SKUAD = SKumpulan Arek Dolan',
    lead: 'It started with a group of university friends who loved travelling, exploring, and making content. Most members now work in IT, so SKUAD Production is home to products built from each member’s hobby. (“Sekumpulan Arek Dolan” is East Javanese for “a bunch of kids who love going out”.)',
    logoTitle: 'The goggled controller',
    logoText: 'A game controller wearing wide-lens ski goggles, carried over from the Skuad Dolan logo. The left side of the lens shows a terminal prompt for IT and Game, the right side green hills for Explorer. The smile is a reminder: keep making things, but keep it fun.',
    valuesTitle: 'How we work',
    contactTitle: 'Want to chat or join?',
    contactBefore: 'Email',
    contactAfter: 'or drop by on Discord.'
  },
  error: {
    notFoundTitle: 'Oops, you got lost.',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    serverTitle: 'Something broke.',
    serverText: 'This page is having trouble. Please try again in a moment.',
    backHome: 'Back to home'
  },
  targetin: {
    categories: 'IT · Android · Finance',
    summary: 'Track income and spending, set a daily Free Budget, and reach savings goals together as a family.',
    status: 'Closed testing',
    pillar: 'IT pillar',
    iconAlt: 'TargetIn icon',
    seoDescription: 'TargetIn, a family finance app for Android by SKUAD Production.',
    heroLead: 'A family finance app: track transactions, set a daily Free Budget, and reach savings goals together.',
    requestAccess: 'Request access on Discord',
    sendEmail: 'Send an email',
    featuresTitle: 'What you can do',
    feature1Title: 'Track money in & out',
    feature1Text: 'Income and spending recorded neatly per wallet.',
    feature2Title: 'Daily Free Budget',
    feature2Text: 'Know how much is still safe to spend today.',
    feature3Title: 'Family goals',
    feature3Text: 'Work toward savings goals with your family members.',
    legalTitle: 'Privacy & account',
    privacyCardText: 'What data is collected and why.',
    deleteCardText: 'How to delete your account and synced data.'
  }
}

export const MESSAGES: Record<Locale, Messages> = { id, en }
