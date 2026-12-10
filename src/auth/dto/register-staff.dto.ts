import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, IsIn } from 'class-validator';
import { Rol } from '../../generated/prisma/enums';

export class RegisterStaffDto {
  @ApiProperty({ example: 'cajero2@test.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '12345678', minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ enum: [Rol.ADMIN, Rol.CAJERO], example: 'CAJERO' })
  @IsIn([Rol.ADMIN, Rol.CAJERO])
  rol: Rol;
}
