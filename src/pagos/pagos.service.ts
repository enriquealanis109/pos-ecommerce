import { PrismaService } from '../prisma/prisma.service';
import { Injectable, BadRequestException } from '@nestjs/common';
import { EstadoVenta, MetodoPago } from '../generated/prisma/enums';

@Injectable()
export class PagosService {
  constructor(private readonly prisma: PrismaService) {}

  async crearIntencionPago(ventaId: number, monto: number) {
    const res = await fetch(`${process.env.MOCKPAY_API_URL}/api/v1/payments`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.MOCKPAY_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: monto,
        currency: 'USD',
        metadata: { order_id: String(ventaId) },
      }),
    });
    if (!res.ok) {
      throw new BadRequestException('No se pudo iniciar el pago con MockPay');
    }
    const data = await res.json();
    return data.checkout_url as string;
  }

  async procesarWebhook(body: any) {
    const ventaId = Number(body?.metadata?.order_id);
    if (!ventaId) return { ok: false };

    const venta = await this.prisma.venta.findUnique({
      where: { id: ventaId },
    });
    if (!venta) return { ok: false };

    if (venta.estado === EstadoVenta.PAGADO) return { ok: true };

    if (body.status === 'SUCCEEDED') {
      await this.prisma.$transaction(async (tx) => {
        await tx.pago.create({
          data: { ventaId, monto: venta.total, metodo: MetodoPago.TARJETA },
        });
        await tx.venta.update({
          where: { id: ventaId },
          data: { estado: EstadoVenta.PAGADO },
        });
      });
    } else {
      await this.prisma.$transaction(async (tx) => {
        const detalles = await tx.detalleVenta.findMany({ where: { ventaId } });
        for (const d of detalles) {
          await tx.producto.update({
            where: { id: d.productoId },
            data: { stock: { increment: d.cantidad } },
          });
        }
        await tx.venta.update({
          where: { id: ventaId },
          data: { estado: EstadoVenta.CANCELADO },
        });
      });
    }
    return { ok: true };
  }
}
