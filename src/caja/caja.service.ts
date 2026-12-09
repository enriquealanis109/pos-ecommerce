import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EstadoCaja, MetodoPago } from '../generated/prisma/enums';
import { AbrirCajaDto } from './dto/abrir-caja.dto';
import { CerrarCajaDto } from './dto/cerrar-caja.dto';

@Injectable()
export class CajaService {
  constructor(private readonly prisma: PrismaService) {}

  async abrir(usuarioId: number, dto: AbrirCajaDto) {
    const abierta = await this.prisma.caja.findFirst({
      where: { usuarioId, estado: EstadoCaja.ABIERTA },
    });
    if (abierta) {
      throw new BadRequestException(
        'Ya tienes una caja abierta, ciérrala primero',
      );
    }
    return this.prisma.caja.create({
      data: {
        montoInicial: dto.montoInicial,
        estado: EstadoCaja.ABIERTA,
        usuarioId,
      },
    });
  }

  async actual(usuarioId: number) {
    const caja = await this.prisma.caja.findFirst({
      where: { usuarioId, estado: EstadoCaja.ABIERTA },
    });
    if (!caja) throw new NotFoundException('No tienes una caja abierta');

    const ventasEfectivo = await this.calcularEfectivo(caja.id);
    return {
      ...caja,
      ventasEfectivo,
      efectivoEsperado: Number(caja.montoInicial) + ventasEfectivo,
    };
  }

  async cerrar(usuarioId: number, dto: CerrarCajaDto) {
    const caja = await this.prisma.caja.findFirst({
      where: { usuarioId, estado: EstadoCaja.ABIERTA },
    });
    if (!caja) throw new BadRequestException('No tienes caja abierta');

    const ventasEfectivo = await this.calcularEfectivo(caja.id);
    const esperado = Number(caja.montoInicial) + ventasEfectivo;
    const diferencia = dto.montoContado - esperado;

    const cerrada = await this.prisma.caja.update({
      where: { id: caja.id },
      data: {
        estado: EstadoCaja.CERRADA,
        fechaCierre: new Date(),
        montoFinal: dto.montoContado,
      },
    });
    return {
      ...cerrada,
      ventasEfectivo,
      esperado,
      contado: dto.montoContado,
      diferencia,
    };
  }

  private async calcularEfectivo(cajaId: number) {
    const agg = await this.prisma.pago.aggregate({
      where: { metodo: MetodoPago.EFECTIVO, venta: { cajaId } },
      _sum: { monto: true },
    });
    return Number(agg._sum.monto ?? 0);
  }
}
