import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.services.js';
import type { CreateProductInput } from './products.services.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async create(@Body() body: CreateProductInput) {
    return this.productsService.createProduct(body);
  }

  @Get()
  async list(@Query('branchId') branchId?: string) {
    return this.productsService.listProducts(branchId);
  }

  @Get('low-stock')
  async lowStock(@Query('threshold') threshold?: string) {
    return this.productsService.lowStock(Number(threshold) || 10);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.productsService.getProductById(id);
  }

  @Patch(':id/stock')
  async updateStock(@Param('id') id: string, @Body('quantity') quantity: number) {
    return this.productsService.updateStock(id, quantity);
  }
}
