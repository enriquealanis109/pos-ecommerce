import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './register.dto';
import { Rol } from '../generated/prisma/enums';
import { RegisterClienteDto } from './register-cliente.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 10);
    return this.prisma.usuario.create({
      data: { email: dto.email, password: passwordHash },
      select: { id: true, email: true, rol: true },
    });
  }

  async login(dto: RegisterDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    });
    if (!usuario || !(await bcrypt.compare(dto.password, usuario.password))) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const payload = { sub: usuario.id, email: usuario.email, rol: usuario.rol };
    return { access_token: await this.jwtService.signAsync(payload) };
  }

  async registrarCliente(dto: RegisterClienteDto) {
    const passwordHash = await bcrypt.hash(dto.password, 10);

    return this.prisma.$transaction(async (tx) => {
      const usuario = await tx.usuario.create({
        data: {
          email: dto.email,
          password: passwordHash,
          rol: Rol.CLIENTE,
        },
      });
      const cliente = await tx.cliente.create({
        data: {
          nombre: dto.nombre,
          telefono: dto.telefono,
          usuarioId: usuario.id,
        },
      });
      return {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol,
        cliente: {
          id: cliente.id,
          nombre: cliente.nombre,
          telefono: cliente.telefono,
        },
      };
    });
  }
}
