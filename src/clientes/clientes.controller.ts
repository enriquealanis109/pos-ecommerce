import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Rol } from '../generated/prisma/enums';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateDireccionDto } from './dto/create-direccion.dto';

@ApiTags('clientes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Rol.CLIENTE)
@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Post('mi-perfil')
  @ApiOperation({ summary: 'Crear el perfil de cliente del usuario logueado' })
  crearPerfil(
    @Body() dto: CreateClienteDto,
    @Req() req: { user: { id: number } },
  ) {
    return this.clientesService.crearPerfil(req.user.id, dto);
  }

  @Get('mi-perfil')
  @ApiOperation({ summary: 'Ver mi perfil con mis direcciones' })
  miPerfil(@Req() req: { user: { id: number } }) {
    return this.clientesService.miPerfil(req.user.id);
  }

  @Post('mi-perfil/direcciones')
  @ApiOperation({ summary: 'Agregar una dirección a mi perfil' })
  agregarDireccion(
    @Body() dto: CreateDireccionDto,
    @Req() req: { user: { id: number } },
  ) {
    return this.clientesService.agregarDireccion(req.user.id, dto);
  }
}
