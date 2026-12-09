import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsPositive,
  Min,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';

class ItemCheckoutDto {
  @ApiProperty({ example: 2 })
  @IsInt()
  @IsPositive()
  productoId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  cantidad: number;
}
export class CheckoutDto {
  @ApiProperty({
    type: [ItemCheckoutDto],
    example: [{ productoId: 2, cantidad: 1 }],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ItemCheckoutDto)
  items: ItemCheckoutDto[];

  @ApiProperty({ example: 1, description: 'Id de una dirección del cliente' })
  @IsInt()
  @IsPositive()
  direccionId: number;
}
