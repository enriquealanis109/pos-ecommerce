import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { EstadoVenta, MetodoPago } from '../../generated/prisma/enums';

export class CambiarEstadoDto {
  @ApiProperty({ enum: EstadoVenta, example: 'PAGADO' })
  @IsEnum(EstadoVenta)
  estado: EstadoVenta;

  @ApiPropertyOptional({
    enum: MetodoPago,
    example: 'TARJETA',
    description: 'Requerido al pasar a PAGADO',
  })
  @IsOptional()
  @IsEnum(MetodoPago)
  metodoPago?: MetodoPago;
}
