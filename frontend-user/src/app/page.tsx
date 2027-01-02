import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section with Public Image */}
      <section className="relative overflow-hidden bg-stone-900 py-28 text-white">
        <img
          src="/images/hero-hotel.jpg"
          alt="Hotel Arcefa"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/75 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Selamat Datang di Hotel Arcefa
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Kenyamanan Terbaik untuk Setiap Momen Menginap Anda
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-stone-200">
              Nikmati kamar elegan, fasilitas lengkap, dan proses reservasi
              online yang praktis. Pesan sekarang dan bayar langsung secara{' '}
              <span className="font-semibold text-amber-300">
                Cash di Tempat
              </span>{' '}
              saat check-in.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/kamar"
                className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-amber-700"
              >
                Lihat Daftar Kamar
                <ArrowRight className="h-4 w-4" />
              </Link>
             