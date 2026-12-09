import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  Min,
  ValidateNested,
  ArrayMaxSize,
  ArrayMinSize,
  IsIn,
} from 'class-validator';
import { MetodoPago } from '../../generated/prisma/enums';
import { Producto } from '../../producto/entities/producto.entity';

class ItemVentaDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  productoId: number;

  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  cantidad: number;
}

export class CreateVentaDto {
  @ApiProperty({
    type: [ItemVentaDto],
    example: [{ productoId: 1, cantidad: 2 }],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ItemVentaDto)
  items: ItemVentaDto[];

  @ApiProperty({ enum: MetodoPago, example: 'EFECTIVO' })
  @IsEnum(MetodoPago)
  metodoPago: MetodoPago;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @IsPositive()
  clienteId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @IsPositive()
  cajaId?: number;
}
