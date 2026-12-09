import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProductoService } from './producto.service';

@ApiTags('catalogo')
@Controller('catalogo')
export class CatalogoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get()
  @ApiOperation({
    summary: 'Catalogo público: productos con stock (sin login)',
  })
  catalogo() {
    return this.productoService.catalogoPublico();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalle público de un producto disponible' })
  detalle(@Param('id') id: string) {
    return this.productoService.catalogoDetalle(+id);
  }
}
