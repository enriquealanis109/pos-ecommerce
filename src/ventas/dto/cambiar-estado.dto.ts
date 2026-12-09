import { IsEnum, IsOptional } from 'class-validator';
import { EstadoVenta, MetodoPago } from '../../generated/prisma/enums';

export class CambiarEstadoDto {
  @IsEnum(EstadoVenta)
  estado: EstadoVenta;

  @IsOptional()
  @IsEnum(MetodoPago)
  metodoPago?: MetodoPago;
}
