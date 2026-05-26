import { Module } from '@nestjs/common';
import { SalesService } from './sales.services.js';
import { SalesController } from './sales.controllers.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  providers: [SalesService],
  controllers: [SalesController]
})
export class SalesModule {}
