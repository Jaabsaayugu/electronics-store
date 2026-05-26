import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.services.js';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async dailySales(branchId?: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this.prisma.sale.findMany({
      where: {
        createdAt: { gte: today },
        branchId: branchId || undefined
      },
      include: { items: true }
    });
  }

  async topProducts(branchId?: string) {
    return this.prisma.saleItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      where: {
        sale: {
          branchId: branchId || undefined,
          status: 'PAID'
        }
      },
      take: 10
    });
  }

  async profitMargins(branchId?: string) {
    const sales = await this.prisma.sale.findMany({
      where: { branchId: branchId || undefined, status: 'PAID' },
      include: { items: { include: { product: true } } }
    });

    return sales.map((sale) => ({
      saleId: sale.id,
      revenue: sale.totalAmount,
      cost: sale.items.reduce((sum, item) => sum + item.quantity * (item.product?.cost ?? 0), 0),
      margin: sale.totalAmount - sale.items.reduce((sum, item) => sum + item.quantity * (item.product?.cost ?? 0), 0)
    }));
  }
}
