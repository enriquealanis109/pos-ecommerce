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
  console.log('Insertando datos...');

  // 2. Admin inicial (bootstrap) desde .env — el demás staff lo crea el admin
  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@test.com';
  const adminPassword = process.env.ADMIN_PASSWORD ?? '12345678';

  await prisma.usuario.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: await bcrypt.hash(adminPassword, 10),
      rol: Rol.ADMIN,
    },
  });

  // 3. Cliente de ejemplo (dato de prueba, para probar el flujo de compra)
  const passwordHash = await bcrypt.hash('12345678', 10);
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
    `Listo. Admin: ${adminEmail} · Cliente: cliente@test.com — pass: 12345678. (El cajero créalo con /auth/register-staff)`,
  );
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
