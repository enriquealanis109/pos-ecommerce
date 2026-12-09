import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';
import { AuthModule } from './auth/auth.module';
import { VentasModule } from './ventas/ventas.module';
import { ClientesModule } from './clientes/clientes.module';

@Module({
  imports: [PrismaModule, CategoriaModule, ProductoModule, AuthModule, VentasModule, ClientesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
