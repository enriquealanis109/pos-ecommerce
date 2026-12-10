import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PagosService } from './pagos.service';

@ApiTags('pagos')
@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Post('webhook')
  @ApiOperation({ summary: 'Webhook de MockPay' })
  webhook(@Body() body: any) {
    return this.pagosService.procesarWebhook(body);
  }
}
