import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min } from 'class-validator';

export class CerrarCajaDto {
  @ApiProperty({ example: 500, description: 'Efectivo contado físicamente' })
  @IsNumber()
  @Min(0)
  montoContado: number;
}
