import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log(' base de datos seed...');

  await prisma.producto.deleteMany();

  // Creo los productos iniciales de la tarea 3:
  const productos = await prisma.producto.createMany({
    data: [
      {
        titulo: 'Lavarropas',
        imagen: 'https://aremsaprod.vtexassets.com/arquivos/ids/824647-1200-auto?v=638798298098230000&width=1200&height=auto&aspect=true',
        precio: 579999,
      },
      {
        titulo: 'Laptop',
        imagen: 'https://p3-ofp.static.pub/fes/cms/2022/12/05/7ma709l7tycjnsiedci9laddhjhts3918439.png',
        precio: 1030000,
      },
      {
        titulo: 'zapatilla',
        imagen: 'https://www.dexter.com.ar/dw/image/v2/BDTF_PRD/on/demandware.static/-/Sites-365-dabra-catalog/default/dwa70462e8/products/PU402479-53/PU402479-53-2.JPG?sw=600&sh=600',
        precio: 99999,
      },
    ],
  });

  console.log(`Created ${productos.count} productos`);
}

main()
  .catch((e) => {
    console.error('Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });