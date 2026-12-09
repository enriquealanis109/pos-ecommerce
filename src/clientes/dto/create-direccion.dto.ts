import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class CreateDireccionDto {
  @IsString()
  @IsNotEmpty()
  calle: string;

  @IsString()
  @IsNotEmpty()
  ciudad: string;

  @IsOptional()
  @IsString()
  referencia?: string;
}
