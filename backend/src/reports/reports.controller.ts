import { Controller, Get, Query } from '@nestjs/common';
import { ReportsService } from './reports.services.js';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('daily-sales')
  async dailySales(@Query('branchId') branchId?: string) {
    return this.reportsService.dailySales(branchId);
  }

  @Get('top-products')
  async topProducts(@Query('branchId') branchId?: string) {
    return this.reportsService.topProducts(branchId);
  }

  @Get('profit-margins')
  async profitMargins(@Query('branchId') branchId?: string) {
    return this.reportsService.profitMargins(branchId);
  }
}
