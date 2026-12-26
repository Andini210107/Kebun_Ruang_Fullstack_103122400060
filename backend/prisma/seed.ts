import { PrismaClient, PlantStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('KebunRuang123!', 12);

  const user = await prisma.user.upsert({
    where: { email: 'demo@kebunruang.com' },
    update: {},
    create: {
      name: 'Demo KebunRuang',
      email: 'demo@kebunruang.com',
      password,
    },
  });

  const existingPlants = await prisma.plant.count({
    where: { userId: user.id },
  });

  if (existingPlants === 0) {
    await prisma.plant.createMany({
      data: [
        {
          name: 'Monstera',
          scientific: 'Monstera deliciosa',
          category: 'Tanaman Hias',
          location: 'Ruang Tamu',
          wateringDays: 5,
          lastWatered: new Date(),
          status: PlantStatus.SEHAT,
          notes: 'Letakkan di tempat dengan cahaya tidak langsung.',
          userId: user.id,
        },
        {
          name: 'Lidah Mertua',
          scientific: 'Dracaena trifasciata',
          category: 'Tanaman Hias',
          location: 'Kamar Tidur',
          wateringDays: 10,
          lastWatered: new Date(Date.now() - 12 * 86400000),
          status: PlantStatus.PERLU_DISIRAM,
          notes: 'Periksa kondisi tanah sebelum menyiram.',
          userId: user.id,
        },
        {
          name: 'Sirih Gading',
          scientific: 'Epipremnum aureum',
          category: 'Tanaman Rambat',
          location: 'Teras',
          wateringDays: 4,
          lastWatered: new Date(),
          status: PlantStatus.SEHAT,
          notes: 'Pangkas daun yang sudah menguning.',
          userId: user.id,
        },
        {
          name: 'Anggrek',
          scientific: 'Orchidaceae',
          category: 'Tanaman Bunga',
          location: 'Taman',
          wateringDays: 3,
          lastWatered: new Date(Date.now() - 5 * 86400000),
          status: PlantStatus.PERLU_PERAWATAN,
          notes: 'Periksa kondisi akar dan media tanam.',
          userId: user.id,
        },
      ],
    });
  }

  console.log('Seed KebunRuang berhasil dijalankan.');
  console.log(`Akun demo: ${user.email}`);
  console.log('Password demo: KebunRuang123!');
}

main()
  .catch((error) => {
    console.error('Seed gagal dijalankan:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
