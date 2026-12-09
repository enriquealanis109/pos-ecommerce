import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { CreateDireccionDto } from './dto/create-direccion.dto';

@Injectable()
export class ClientesService {
  constructor(private readonly prisma: PrismaService) {}

  async crearPerfil(usuarioId: number, dto: CreateClienteDto) {
    const existe = await this.prisma.cliente.findUnique({
      where: { usuarioId },
    });
    if (existe) throw new ConflictException('Ya tienes un perfil de cliente');
    return this.prisma.cliente.create({ data: { ...dto, usuarioId } });
  }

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
