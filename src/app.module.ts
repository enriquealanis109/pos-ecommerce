import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';
import { AuthModule } from './auth/auth.module';
import { VentasModule } from './ventas/ventas.module';
import { ClientesModule } from './clientes/clientes.module';
import { CajaModule } from './caja/caja.module';
import { PagosModule } from './pagos/pagos.module';

@Module({
  imports: [
    PrismaModule,
    CategoriaModule,
    ProductoModule,
    AuthModule,
    VentasModule,
    ClientesModule,
    CajaModule,
    PagosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
