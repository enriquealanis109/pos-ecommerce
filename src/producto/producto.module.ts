import { Module } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { CategoriaModule } from '../categoria/categoria.module';
import { CatalogoController } from './catalogo.controller';

@Module({
  imports: [CategoriaModule],
  controllers: [ProductoController, CatalogoController],
  providers: [ProductoService],
})
export class ProductoModule {}
