import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import productosRouter from './routes/productos';
import cors from "cors";

const prisma = new PrismaClient();
const app = express();
const PORT = 4000;

app.use(express.json());
app.use(cors());

// Endpoint raíz
app.get('/', (_req: Request, res: Response) => {
  res.send('Servidor Express + Prisma + SQLite funcionando...');
});

// Rutas de productos
app.use('/products', productosRouter);

// Main async function (opcional seed)
async function main() {
  const count = await prisma.producto.count();
  if (count === 0) {
    await prisma.producto.create({
      data: {
        titulo: 'Monitor',
        imagen: 'https://http2.mlstatic.com/D_NQ_NP_994791-MLA91949767773_092025-O.webp',
        precio: 700339,
      },
    });
  }
  console.log('Main ejecutado');
}

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  try {
    await main();
  } catch (error) {
    console.error('Error en main:', error);
  } finally {
    await prisma.$disconnect();
  }
});


