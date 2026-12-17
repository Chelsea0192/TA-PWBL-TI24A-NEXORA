import Link from 'next/link';
import {
  ArrowRight,
  Banknote,
  BedDouble,
  Coffee,
  ShieldCheck,
  Sparkles,
  Tv,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';

const featuredRooms = [
  {
    name: 'Arcefa Standard Room',
    type: 'Standard',
    price: 'Rp 350.000',
    image: '/images/room-standard.jpg',
    desc: 'Kamar nyaman dengan nuansa kayu hangat dan tempat tidur premium.',
  },
  {
    name: 'Arcefa Deluxe Room',
    type: 'Deluxe',
    price: 'Rp 550.000',
    image: '/images/room-deluxe.svg',
    desc: 'Ruang lebih luas dengan jendela panorama kota dan fasilitas lengkap.',
  },
  {
    name: 'Arcefa Presidential Suite',
    type: 'Suite',
    price: 'Rp 1.250.000',
    image: '/images/room-suite.svg',
    desc: 'Suite mewah dengan ruang tamu terpisah dan akses penuh fasilitas hotel.',
  },
];

const hotelFacilities = [
  { name: 'Wi-Fi Cepat 24 Jam', icon: Wifi },
  { name: 'AC Otomatis', icon: Wind },
  { name: 'Smart TV', icon: Tv },
  { name: 'Sarapan Pagi', icon: Coffee },
  { name: 'Kolam Renang', icon: Waves },
];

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
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Booking Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Pilihan Kamar
            </span>
            <h2 className="mt-1 text-3xl font-bold text-stone-900">
              Kamar Unggulan Hotel Arcefa
            </h2>
          </div>
          <Link
            href="/kamar"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:underline"
          >
            Lihat Semua Kamar <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredRooms.map((room) => (
            <div
              key={room.name}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-56 overflow-hidden bg-stone-200">
                <img
                  src={room.image}
                  alt={room.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-stone-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {room.type}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-stone-900">
                  {room.name}
                </h3>
                <p className="mt-2 text-sm text-stone-600">{room.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                  <span className="text-base font-bold text-amber-800">
                    {room.price}{' '}
                    <span className="text-xs font-normal text-stone-500">
                      / malam
                    </span>
                  </span>
                  <Link
                    href="/kamar"
                    className="rounded-xl bg-amber-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-800"
                  >
                    Pesan
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities Banner */}
      <section className="bg-stone-100 py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Fasilitas Hotel
            </span>
            <h2 className="mt-1 text-2xl font-bold text-stone-900">
              Fasilitas Lengkap untuk Kenyamanan Anda
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {hotelFacilities.map((fac) => {
              const Icon = fac.icon;
              return (
                <div
                  key={fac.name}
                  className="flex flex-col items-center rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mt-3 text-sm font-semibold text-stone-800">
                    {fac.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <BedDouble className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-stone-900">
              Kamar Nyaman & Modern
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Pilihan kamar Standard, Deluxe, hingga Suite dengan fasilitas
              lengkap dan kebersihan terjaga.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Banknote className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-stone-900">
              Bayar Cash di Tempat
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Tidak perlu transfer di awal. Reservasi online sekarang dan
              lakukan pembayaran tunai di resepsionis saat tiba.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-stone-900">
              Riwayat & Status Real-Time
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Pantau status reservasi dan pembayaran Anda secara langsung
              melalui halaman riwayat pelanggan.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
