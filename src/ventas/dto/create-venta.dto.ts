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

class ItemVentaDto {
  @IsInt()
  @IsPositive()
  productoId: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}

export class CreateVentaDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ItemVentaDto)
  items: ItemVentaDto[];

  @IsEnum(MetodoPago)
  metodoPago: MetodoPago;

  @IsOptional()
  @IsInt()
  @IsPositive()
  clienteId?: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  cajaId?: number;
}
