import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsInt,
  IsPositive,
  Min,
} from 'class-validator';

export class CreateProductoDto {
  @ApiProperty({ example: 'Laptop HP 15' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiPropertyOptional({ example: 'Core i5, 8GB RAM, 256GB SSD' })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({
    example: 8000,
    description: 'Costo inter (no se muestra al publico)',
  })
  @IsNumber()
  @IsPositive()
  costoAdquisicion: number;

  @ApiProperty({ example: '12000' })
  @IsNumber()
  @IsPositive()
  precioVenta: number;

  @ApiProperty({ example: '10' })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiProperty({ example: '1' })
  @IsInt()
  @IsPositive()
  categoriaId: number;
}
