import { Module } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { CategoriaModule } from '../categoria/categoria.module';

@Module({
  imports: [CategoriaModule],
  controllers: [ProductoController],
  providers: [ProductoService],
})
export class ProductoModule {}
