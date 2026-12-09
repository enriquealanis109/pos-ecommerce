import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProductoService } from './producto.service';

@ApiTags('catalogo')
@Controller('catalogo')
export class CatalogoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get()
  catalogo() {
    return this.productoService.catalagoPublico();
  }

  @Get(':id')
  detalle(@Param('id') id: string) {
    return this.productoService.catalogoDetalle(+id);
  }
}
