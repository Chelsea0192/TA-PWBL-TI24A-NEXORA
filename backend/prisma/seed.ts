import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { createHash } from 'crypto';
import { Pool } from 'pg';

const connectionString =
 process.env.DATABASE_URL ??
   'postgresql://postgres:postgres@localhost:5432/TA-PWBL-TI24A-NEXORA?schema=public';
const pool = new Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

function hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
}

async function main() {
    return createHash('sha256').update(password).digest('hex');
}

async function main() {
    await prisma.user.upsert({
        where: { email: 'admin@arcefa.com' },
        update: {},
        create: {
            name: 'Admin Hotel Arcefa',
            email: 'admin@arcefa.com',
            password: hashPassword('admin123'),
            phone: '081100000001',
            role: 'ADMIN',
 },
  });

  await prisma.user.upsert({
    where: { email: 'budi@arcefa.com' },
     update: {},
     create: {
        name: 'Budi Santoso',
        email: 'budi@arcefa.com',
        password: hashPassword('user123'),
        phone: '081234567890',
        role: 'USER',
},
  });

  const facilityNames = [
    { name: 'Wi-Fi Gratis', description: 'Internet cepat 24 jam' },
    { name: 'AC', description: 'Pendingin ruangan otomatis' },
    { name: 'Smart TV', description: 'TV layar datar dengan layanan streaming' },
    { name: 'Sarapan Pagi', description: 'Termasuk sarapan untuk tamu' },
    { name: 'Kolam Renang', description: 'Akses kolam renang hotel' },
  ],

  const facilities: { id: number }[] = [];
  for (const f of facilityNames) {
    const fac = await prisma.facility.upsert({
        where: { name: f.name },
        update: {},
        create: f,
  });
  facilities.push(fac);
}
const roomsData = [
    {
    roomNumber: '101',
    name: 'Arcefa Standard Room'
    type: 'Standard',
    price: 350000,
    capacity: 2,
    imageUrl: '/images/room-standard.jpg',
    description: 'Kamar nyaman dan bersih, cocok untuk perjalanan bisnis maupun liburan singkat.',
    },
    {
    roomNumber: '102',
    name: 'Arcefa Deluxe Room',
    type: 'Deluxe',
    price: 550000,
    capacity: 2,
    imageUrl: '/images/room-deluxe.svg',
    description: 'Kamar luas dengan jendela besar, pencahayaan hangat, dan fasilitas lengkap.',
    },
    {
    roomNumber: '201',
    name: 'Arcefa Executive Room',
    type: 'Deluxe',
    price: 750000,
    capacity: 3,
    imageUrl: '/images/room-deluxe.svg',
    description: 'Kamar eksklusif di lantai atas dengan area kerja dan sarapan pagi.',
    },
    {
    roomNumber: '301',
    name: 'Arcefa Presidential Suite',
    type: 'Suite',
    price: 1250000,
    capacity: 4,
    imageUrl: '/images/room-suite.svg',
    description: 'Suite mewah dengan ruang tamu terpisah, pemandangan kota, dan akses penuh fasilitas hotel.',
    },
];
for (const r of roomsData) {
     await prisma.room.upsert({
        where: { roomNumber: r.roomNumber },
        update: {},
        create: {
            ...r,
            facilities: {
                create: facilities.map((f) => ({ facilityId: f.id })),
      },
},
});
}

console.log('Seed data Hotel Arcefa berhasil ditambahkan!');
}

main()
.catch((e) => {
    console.error(e);
    process.exit(1);
 })

 .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
 });