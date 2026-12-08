import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';

@Module({
  imports: [PrismaModule, CategoriaModule, ProductoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
