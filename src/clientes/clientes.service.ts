import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDireccionDto } from './dto/create-direccion.dto';

@Injectable()
export class ClientesService {
  constructor(private readonly prisma: PrismaService) {}

  async miPerfil(usuarioId: number) {
    const cliente = await this.prisma.cliente.findUnique({
      where: { usuarioId },
      include: { direcciones: true },
    });
    if (!cliente)
      throw new NotFoundException('Aún no tienes perfil de cliente');
    return cliente;
  }

  async agregarDireccion(usuarioId: number, dto: CreateDireccionDto) {
    const cliente = await this.prisma.cliente.findUnique({
      where: { usuarioId },
    });
    if (!cliente)
      throw new NotFoundException('Primero crea tu perfil de cliente');
    return this.prisma.direccion.create({
      data: { ...dto, clienteId: cliente.id },
    });
  }
}
