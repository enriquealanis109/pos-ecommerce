import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min } from 'class-validator';

export class AbrirCajaDto {
  @ApiProperty({ example: 500, description: 'Fondo inicial de la caja' })
  @IsNumber()
  @Min(0)
  montoInicial: number;
}
