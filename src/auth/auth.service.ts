import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { Rol } from '../generated/prisma/enums';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterStaffDto } from './dto/register-staff.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // Regístrate: crea tu cuenta de CLIENTE con su perfil (transacción)
  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 10);
    return this.prisma.$transaction(async (tx) => {
      const usuario = await tx.usuario.create({
        data: { email: dto.email, password: passwordHash, rol: Rol.CLIENTE },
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

  async login(dto: LoginDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    });
    if (!usuario || !(await bcrypt.compare(dto.password, usuario.password))) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const payload = { sub: usuario.id, email: usuario.email, rol: usuario.rol };
    return { access_token: await this.jwtService.signAsync(payload) };
  }

  // Solo un ADMIN puede crear staff (admin o cajero)
  async registerStaff(dto: RegisterStaffDto) {
    if (dto.rol === Rol.CLIENTE) {
      throw new BadRequestException('Para clientes usa el registro público');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);
    return this.prisma.usuario.create({
      data: { email: dto.email, password: passwordHash, rol: dto.rol },
      select: { id: true, email: true, rol: true },
    });
  }
}
