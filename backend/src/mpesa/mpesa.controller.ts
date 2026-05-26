import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MpesaService } from './mpesa.services.js';
import type { MpesaCallbackPayload } from './mpesa.services.js';

@Controller('mpesa')
export class MpesaController {
  constructor(private readonly mpesaService: MpesaService) {}

  @Post('stk-push')
  async stkPush(@Body() body: { phone: string; amount: number; accountReference: string; transactionDesc: string }) {
    return this.mpesaService.initiateStkPush(body.phone, body.amount, body.accountReference, body.transactionDesc);
  }

  @Post('callback')
  async callback(@Body() body: MpesaCallbackPayload) {
    return this.mpesaService.handleCallback(body);
  }

  @Get('verify/:receipt')
  async verify(@Param('receipt') receipt: string) {
    return this.mpesaService.verifyPayment(receipt);
  }
}
