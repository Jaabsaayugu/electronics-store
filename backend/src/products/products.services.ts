import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.services.js';

export type CreateProductInput = Omit<
  Prisma.ProductUncheckedCreateInput,
  'id' | 'createdAt' | 'updatedAt' | 'saleItems'
>;

@Injectable()
export class ProductsService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async createProduct(data: CreateProductInput) {
    return this.prisma.product.create({ data });
  }

  async listProducts(branchId?: string) {
    return this.prisma.product.findMany({
      where: branchId ? { branchId } : undefined,
      orderBy: { updatedAt: 'desc' }
    });
  }

  async getProductById(id: string) {
    return this.prisma.product.findUnique({ where: { id } });
  }

  async updateStock(id: string, quantity: number) {
    return this.prisma.product.update({
      where: { id },
      data: { stock: { increment: quantity } }
    });
  }

  async lowStock(threshold = 10) {
    return this.prisma.product.findMany({
      where: { stock: { lt: threshold } },
      orderBy: { stock: 'asc' }
    });
  }
}
