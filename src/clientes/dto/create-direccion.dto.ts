import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class CreateDireccionDto {
  @ApiProperty({ example: 'Av. Reforma 322' })
  @IsString()
  @IsNotEmpty()
  calle: string;

  @ApiProperty({ example: 'CDMX' })
  @IsString()
  @IsNotEmpty()
  ciudad: string;

  @ApiPropertyOptional({ example: 'Casa de dos pisos, color beige' })
  @IsOptional()
  @IsString()
  referencia?: string;
}
