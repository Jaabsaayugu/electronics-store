import { Inject, Injectable } from '@nestjs/common';
import type { PaymentMethod } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.services.js';

export interface CreateSaleInput {
  cashierId: string;
  branchId?: string;
  customerId?: string;
  paymentMethod: PaymentMethod;
  mpesaReceipt?: string;
  items: { productId: string; quantity: number; price: number }[];
}

@Injectable()
export class SalesService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async createSale(data: CreateSaleInput) {
    const totalAmount = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const sale = await this.prisma.sale.create({
      data: {
        cashierId: data.cashierId,
        branchId: data.branchId,
        customerId: data.customerId,
        totalAmount,
        paymentMethod: data.paymentMethod,
        mpesaReceipt: data.mpesaReceipt,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: { items: true }
    });

    await Promise.all(
      data.items.map((item) =>
        this.prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } }
        })
      )
    );

    return sale;
  }

  async getSales(branchId?: string) {
    return this.prisma.sale.findMany({
      where: branchId ? { branchId } : undefined,
      include: { items: true, cashier: true, customer: true },
      orderBy: { createdAt: 'desc' }
    });
  }

  async refundSale(id: string) {
    const sale = await this.prisma.sale.update({
      where: { id },
      data: { status: 'REFUNDED' },
      include: { items: true }
    });

    await Promise.all(
      sale.items.map((item) =>
        this.prisma.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } }
        })
      )
    );

    return sale;
  }
}
