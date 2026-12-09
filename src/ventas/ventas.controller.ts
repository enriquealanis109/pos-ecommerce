import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Rol } from '../generated/prisma/enums';
import { VentasService } from './ventas.service';
import { CreateVentaDto } from './dto/create-venta.dto';
import { CheckoutDto } from './dto/checkout.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { CambiarEstadoDto } from './dto/cambiar-estado.dto';

@ApiTags('ventas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Rol.ADMIN, Rol.CAJERO)
@Controller('ventas')
export class VentasController {
  constructor(private readonly ventasService: VentasService) {}

  @Post()
  @ApiOperation({
    summary: 'Venta de mostrador (POS): descuenta stock y registra el pago',
  })
  create(
    @Body() createVentaDto: CreateVentaDto,
    @Req() req: { user: { id: number } },
  ) {
    return this.ventasService.create(createVentaDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las ventas' })
  findAll() {
    return this.ventasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Ver una venta con su detalle y pagos' })
  findOne(@Param('id') id: string) {
    return this.ventasService.findOne(+id);
  }

  @Patch(':id/cancelar')
  @ApiOperation({ summary: 'Cancelar una venta y devolver el stock (ADMIN)' })
  @Roles(Rol.ADMIN)
  cancelar(@Param('id') id: string) {
    return this.ventasService.cancelar(+id);
  }

  @Post('checkout')
  @ApiOperation({
    summary: 'Checkout web: el cliente crea un pedido (nace PENDIENTE)',
  })
  @Roles(Rol.CLIENTE)
  checkout(@Body() dto: CheckoutDto, @Req() req: { user: { id: number } }) {
    return this.ventasService.checkoutWeb(req.user.id, dto);
  }

  @Patch(':id/estado')
  @ApiOperation({ summary: 'Avanzar el estado del pedido (ADMIN)' })
  @Roles(Rol.ADMIN)
  avanzarEstado(@Param('id') id: string, @Body() dto: CambiarEstadoDto) {
    return this.ventasService.avanzarEstado(+id, dto);
  }
}
