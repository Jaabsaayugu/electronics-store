import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { SalesService } from './sales.services.js';
import type { CreateSaleInput } from './sales.services.js';

@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  async create(@Body() body: CreateSaleInput) {
    return this.salesService.createSale(body);
  }

  @Get()
  async list(@Query('branchId') branchId?: string) {
    return this.salesService.getSales(branchId);
  }

  @Patch(':id/refund')
  async refund(@Param('id') id: string) {
    return this.salesService.refundSale(id);
  }
}
