import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './register.dto';
import { RegisterClienteDto } from './register-cliente.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Registrar un nuevo usuario (rol CLIENTE por defecto)',
  })
  @ApiResponse({ status: 201, description: 'Usuario creado' })
  @ApiResponse({ status: 409, description: 'El usuario ya está registrado' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión y obtener el token JWT' })
  @ApiResponse({ status: 201, description: 'Devuelve el acces_token' })
  @ApiResponse({ status: 401, description: 'Credenciales inválidas' })
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: RegisterDto) {
    return this.authService.login(dto);
  }

  @Post('register-cliente')
  @ApiOperation({ summary: 'Registrar un cliente' })
  @ApiResponse({ status: 201, description: 'Cliente registrado' })
  @ApiResponse({ status: 409, description: 'El correo ya está registrado' })
  registerCliente(@Body() dto: RegisterClienteDto) {
    return this.authService.registrarCliente(dto);
  }
}
