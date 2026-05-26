import { Module } from '@nestjs/common';
import { MpesaService } from './mpesa.services.js';
import { MpesaController } from './mpesa.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  providers: [MpesaService],
  controllers: [MpesaController]
})
export class MpesaModule {}
