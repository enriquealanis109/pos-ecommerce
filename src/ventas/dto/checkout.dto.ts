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
  @IsInt()
  @IsPositive()
  productoId: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}
export class CheckoutDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ItemCheckoutDto)
  items: ItemCheckoutDto[];

  @IsInt()
  @IsPositive()
  direccionId: number;
}
