import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { Rol } from '../src/generated/prisma/enums';
import bcrypt from 'bcryptjs';

// 1. Conexión: igual que tu PrismaService, el seed necesita el adapter
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL as string,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Sembrando datos...');

  // 2. Una contraseña cifrada para todos (solo para pruebas)
  const passwordHash = await bcrypt.hash('12345678', 10);

  // 3. Un usuario por cada rol (upsert = crea si no existe, ignora si ya existe)
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: { email: 'admin@test.com', password: passwordHash, rol: Rol.ADMIN },
  });
  const cajero = await prisma.usuario.upsert({
    where: { email: 'cajero@test.com' },
    update: {},
    create: {
      email: 'cajero@test.com',
      password: passwordHash,
      rol: Rol.CAJERO,
    },
  });
  const clienteUser = await prisma.usuario.upsert({
    where: { email: 'cliente@test.com' },
    update: {},
    create: {
      email: 'cliente@test.com',
      password: passwordHash,
      rol: Rol.CLIENTE,
    },
  });

  // 4. Perfil de cliente (1:1 con su usuario) + una dirección anidada
  await prisma.cliente.upsert({
    where: { usuarioId: clienteUser.id },
    update: {},
    create: {
      nombre: 'Juan Pérez',
      telefono: '8441234567',
      usuarioId: clienteUser.id,
      direcciones: {
        create: {
          calle: 'Av. Siempre Viva 742',
          ciudad: 'Saltillo',
          referencia: 'Casa azul',
        },
      },
    },
  });

  // 5. Categorías (nombre es único, por eso upsert funciona)
  const electronica = await prisma.categoria.upsert({
    where: { nombre: 'Electrónica' },
    update: {},
    create: { nombre: 'Electrónica' },
  });
  const accesorios = await prisma.categoria.upsert({
    where: { nombre: 'Accesorios' },
    update: {},
    create: { nombre: 'Accesorios' },
  });

  // 6. Productos con stock inicial
  await prisma.producto.createMany({
    data: [
      {
        nombre: 'Laptop Dell',
        descripcion: 'Core i5, 8GB',
        costoAdquisicion: 8000,
        precioVenta: 12000,
        stock: 10,
        categoriaId: electronica.id,
      },
      {
        nombre: 'Mouse inalámbrico',
        descripcion: 'Logitech',
        costoAdquisicion: 150,
        precioVenta: 300,
        stock: 50,
        categoriaId: accesorios.id,
      },
      {
        nombre: 'Teclado mecánico',
        costoAdquisicion: 400,
        precioVenta: 800,
        stock: 20,
        categoriaId: accesorios.id,
      },
    ],
  });

  console.log(
    '✅ Listo. Usuarios: admin@test.com / cajero@test.com / cliente@test.com — contraseña: 12345678',
  );
}

main()
  .catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
