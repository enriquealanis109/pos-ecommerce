import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Rol } from '../generated/prisma/enums';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateDireccionDto } from './dto/create-direccion.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Rol.CLIENTE)
@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Post('mi-perfil')
  crearPerfil(
    @Body() dto: CreateClienteDto,
    @Req() req: { user: { id: number } },
  ) {
    return this.clientesService.crearPerfil(req.user.id, dto);
  }

  @Get('mi-perfil')
  miPerfil(@Req() req: { user: { id: number } }) {
    return this.clientesService.miPerfil(req.user.id);
  }

  @Post('mi-perfil/direcciones')
  agregarDireccion(
    @Body() dto: CreateDireccionDto,
    @Req() req: { user: { id: number } },
  ) {
    return this.clientesService.agregarDireccion(req.user.id, dto);
  }
}
