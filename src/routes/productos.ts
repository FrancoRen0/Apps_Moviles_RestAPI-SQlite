import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Función para obtener todos los productos
async function getAllProducts() {
  try {
    const productos = await prisma.producto.findMany();
    return productos;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

// Función para crear un producto
async function createProduct(titulo: string, imagen: string, precio: number) {
  try {
    const producto = await prisma.producto.create({
      data: { titulo, imagen, precio },
    });
    return producto;
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

// Función para obtener producto por ID
async function getProductById(id: number) {
  try {
    const producto = await prisma.producto.findUnique({ where: { id } });
    return producto;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    throw error;
  }
}



// Endpoints usando las funciones async

router.get('/', async (_req: Request, res: Response) => {
  try {
    const productos = await getAllProducts();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  const { titulo, imagen, precio } = req.body;
  try {
    const nuevoProducto = await createProduct(titulo, imagen, Number(precio));
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const producto = await getProductById(id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});



export default router;

