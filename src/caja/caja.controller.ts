import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../generated/prisma/enums';
import { CajaService } from './caja.service';
import { AbrirCajaDto } from './dto/abrir-caja.dto';
import { CerrarCajaDto } from './dto/cerrar-caja.dto';

@ApiTags('caja')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Rol.ADMIN, Rol.CAJERO)
@Controller('caja')
export class CajaController {
  constructor(private readonly cajaService: CajaService) {}

  @Post('abrir')
  @ApiOperation({ summary: 'Abrir caja con un monto inicial' })
  abrir(@Body() dto: AbrirCajaDto, @Req() req: { user: { id: number } }) {
    return this.cajaService.abrir(req.user.id, dto);
  }

  @Get('actual')
  @ApiOperation({ summary: 'Ver la caja abierta y el efectivo esperado' })
  actual(@Req() req: { user: { id: number } }) {
    return this.cajaService.actual(req.user.id);
  }

  @Post('cerrar')
  @ApiOperation({ summary: 'Cerrar caja y calcular el cuadre' })
  cerrar(@Body() dto: CerrarCajaDto, @Req() req: { user: { id: number } }) {
    return this.cajaService.cerrar(req.user.id, dto);
  }
}
