import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EstadoVenta, Canal, MetodoPago } from '../generated/prisma/enums';
import { CambiarEstadoDto } from './dto/cambiar-estado.dto';
import { CreateVentaDto } from './dto/create-venta.dto';
import { CheckoutDto } from './dto/checkout.dto';
import { PagosService } from '../pagos/pagos.service';

@Injectable()
export class VentasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pagos: PagosService,
  ) {}

  async create(dto: CreateVentaDto, usuarioId: number) {
    return this.prisma.$transaction(async (tx) => {
      let total = 0;
      const detalles: {
        productoId: number;
        cantidad: number;
        precioUnitario: number;
      }[] = [];

      for (const item of dto.items) {
        const producto = await tx.producto.findUnique({
          where: { id: item.productoId },
        });
        if (!producto)
          throw new NotFoundException(
            `El producto ${item.productoId} no existe`,
          );

        const actualizado = await tx.producto.updateMany({
          where: { id: item.productoId, stock: { gte: item.cantidad } },
          data: { stock: { decrement: item.cantidad } },
        });
        if (actualizado.count === 0) {
          throw new BadRequestException(
            `Stock insuficiente de "${producto.nombre}"`,
          );
        }

        total += Number(producto.precioVenta) * item.cantidad;
        detalles.push({
          productoId: item.productoId,
          cantidad: item.cantidad,
          precioUnitario: Number(producto.precioVenta),
        });
      }

      return tx.venta.create({
        data: {
          canal: Canal.MOSTRADOR,
          estado: EstadoVenta.ENTREGADO,
          total,
          usuarioId,
          clienteId: dto.clienteId,
          cajaId: dto.cajaId,
          detalles: { create: detalles },
          pagos: { create: { monto: total, metodo: dto.metodoPago } },
        },
        include: { detalles: true, pagos: true },
      });
    });
  }

  findAll() {
    return this.prisma.venta.findMany({
      include: { detalles: true, pagos: true, cliente: true },
    });
  }

  async findOne(id: number) {
    const venta = await this.prisma.venta.findUnique({
      where: { id },
      include: { detalles: { include: { producto: true } }, pagos: true },
    });
    if (!venta) throw new NotFoundException(`La venta ${id} no existe`);
    return venta;
  }

  async cancelar(id: number) {
    return this.prisma.$transaction(async (tx) => {
      const venta = await tx.venta.findUnique({
        where: { id },
        include: { detalles: true },
      });
      if (!venta) throw new NotFoundException(`La venta ${id} no existe`);

      if (venta.estado === EstadoVenta.CANCELADO) {
        throw new BadRequestException('La venta ya está cancelada');
      }

      for (const detalle of venta.detalles) {
        await tx.producto.update({
          where: { id: detalle.productoId },
          data: { stock: { increment: detalle.cantidad } },
        });
      }
      return tx.venta.update({
        where: { id },
        data: { estado: EstadoVenta.CANCELADO },
      });
    });
  }

  async checkoutWeb(usuarioId: number, dto: CheckoutDto) {
    const cliente = await this.prisma.cliente.findUnique({
      where: { usuarioId },
    });
    if (!cliente)
      throw new BadRequestException(
        'Necesitas un perFIL de cliente para comprar',
      );

    const direccion = await this.prisma.direccion.findUnique({
      where: { id: dto.direccionId },
    });
    if (!direccion || direccion.clienteId !== cliente.id) {
      throw new BadRequestException('La direccion no es valida o no es tuya');
    }

    const venta = await this.prisma.$transaction(async (tx) => {
      let total = 0;
      const detalles: {
        productoId: number;
        cantidad: number;
        precioUnitario: number;
      }[] = [];

      for (const item of dto.items) {
        const producto = await tx.producto.findUnique({
          where: { id: item.productoId },
        });
        if (!producto)
          throw new NotFoundException(
            `El producto ${item.productoId} no existe`,
          );

        const actualizado = await tx.producto.updateMany({
          where: { id: item.productoId, stock: { gte: item.cantidad } },
          data: { stock: { decrement: item.cantidad } },
        });
        if (actualizado.count === 0) {
          throw new BadRequestException(
            `Stock insuficiente de "${producto.nombre}"`,
          );
        }
        total += Number(producto.precioVenta) * item.cantidad;
        detalles.push({
          productoId: item.productoId,
          cantidad: item.cantidad,
          precioUnitario: Number(producto.precioVenta),
        });
      }

      return tx.venta.create({
        data: {
          canal: Canal.WEB,
          estado: EstadoVenta.PENDIENTE,
          total,
          usuarioId,
          clienteId: cliente.id,
          direccionId: direccion.id,
          detalles: { create: detalles },
        },
        include: { detalles: true, direccion: true },
      });
    });
    const checkout_url = await this.pagos.crearIntencionPago(
      venta.id,
      Number(venta.total),
    );
    return { venta, checkout_url };
  }

  TRANSICIONES: Record<EstadoVenta, EstadoVenta[]> = {
    PENDIENTE: [EstadoVenta.PAGADO],
    PAGADO: [EstadoVenta.EN_CAMINO],
    EN_CAMINO: [EstadoVenta.ENTREGADO],
    ENTREGADO: [],
    CANCELADO: [],
  };

  async avanzarEstado(id: number, dto: CambiarEstadoDto) {
    const venta = await this.prisma.venta.findUnique({ where: { id } });
    if (!venta) throw new NotFoundException(`La venta ${id} no existe`);

    const permitidos = this.TRANSICIONES[venta.estado];
    if (!permitidos.includes(dto.estado)) {
      throw new BadRequestException(
        `No se puede pasar de ${venta.estado} a ${dto.estado}`,
      );
    }

    if (dto.estado === EstadoVenta.PAGADO) {
      if (!dto.metodoPago) {
        throw new BadRequestException('Falta el metodo de pago');
      }
      return this.prisma.$transaction(async (tx) => {
        await tx.pago.create({
          data: { ventaId: id, monto: venta.total, metodo: dto.metodoPago! },
        });
        return tx.venta.update({
          where: { id },
          data: { estado: dto.estado },
        });
      });
    }

    return this.prisma.venta.update({
      where: { id },
      data: { estado: dto.estado },
    });
  }
}
