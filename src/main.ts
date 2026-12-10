import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new PrismaExceptionFilter());
  const config = new DocumentBuilder()
    .setTitle('POS & E-commerce API')
    .setDescription('Sistema hibrido de punto de venta y comercio electrónico')
    .addBearerAuth()
    .addTag('auth', '1. Autenticación — regístrate o inicia sesión')
    .addTag('catalogo', '2. Catálogo público (sin login)')
    .addTag('clientes', '3. Perfil y direcciones del cliente')
    .addTag('ventas', '4. Ventas: mostrador (POS), checkout web y estados')
    .addTag('pagos', '5. Pagos con MockPay')
    .addTag('caja', '6. Caja: apertura y cierre ')
    .addTag('categoria', '7. Categorías (admin)')
    .addTag('producto', '8. Productos (admin)')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
    customJsStr: `
    setInterval(() => {
      const auth = localStorage.getItem('authorized');
      const topbar = document.querySelector('.topbar-wrapper');
      if (!topbar) return;
      let badge = document.getElementById('user-session-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.id = 'user-session-badge';
        badge.style.cssText = 'color:#fff;margin-left:auto;font-family:sans-serif;font-size:13px;background:#1b1b1b;padding:6px 12px;border-radius:6px;';
        topbar.appendChild(badge);
      }
      if (auth) {
        try {
          const parsed = JSON.parse(auth);
          const token = parsed.bearer?.value;
          const payload = JSON.parse(atob(token.split('.')[1]));
          badge.style.color = '#49cc90';
          badge.style.border = '1px solid #49cc90';
          badge.textContent = '👤 ' + payload.email + ' (' + payload.rol + ')';
          return;
        } catch (e) {}
      }
      badge.style.color = '#fff';
      badge.style.border = 'none';
      badge.textContent = '🔒 No autenticado';
    }, 1000);
  `,
  });

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
