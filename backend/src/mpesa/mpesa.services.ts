import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.services.js';

interface MpesaCallbackMetadataItem {
  Name: string;
  Value?: string | number;
}

export interface MpesaCallbackPayload {
  Body?: {
    stkCallback?: {
      CheckoutRequestID?: string;
      ResultCode?: number;
      CallbackMetadata?: {
        Item?: MpesaCallbackMetadataItem[];
      };
    };
  };
}

@Injectable()
export class MpesaService {
  private readonly logger = new Logger(MpesaService.name);

  constructor(
    @Inject(ConfigService)
    private readonly configService: ConfigService,
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  private getDarajaUrl(path: string): string {
    const env = this.configService.get<string>('MPESA_ENVIRONMENT') || 'sandbox';
    return env === 'production'
      ? `https://api.safaricom.co.ke/${path}`
      : `https://sandbox.safaricom.co.ke/${path}`;
  }

  async initiateStkPush(phone: string, amount: number, accountReference: string, transactionDesc: string) {
    const checkoutRequestId = `STK-${Date.now()}`;
    const stkPushUrl = this.getDarajaUrl('mpesa/stkpush/v1/processrequest');
    const transaction = await this.prisma.mpesaTransaction.create({
      data: {
        phone,
        amount,
        receipt: '',
        status: 'PENDING',
        checkoutRequestId
      }
    });

    this.logger.log(
      `Initialized STK push for ${phone} amount ${amount} reference ${accountReference}: ${transactionDesc}`
    );

    return {
      checkoutRequestId,
      message: 'STK Push request created. Await callback.',
      stkPushUrl,
      transactionId: transaction.id
    };
  }

  async handleCallback(payload: MpesaCallbackPayload) {
    const checkoutRequestId = payload?.Body?.stkCallback?.CheckoutRequestID;
    const resultCode = payload?.Body?.stkCallback?.ResultCode;
    const metadata = payload?.Body?.stkCallback?.CallbackMetadata?.Item ?? [];
    const amount = Number(metadata.find((item) => item.Name === 'Amount')?.Value || 0);
    const receipt = String(metadata.find((item) => item.Name === 'MpesaReceiptNumber')?.Value || '');
    const phone = String(metadata.find((item) => item.Name === 'PhoneNumber')?.Value || '');

    if (!checkoutRequestId) {
      this.logger.warn('Received M-Pesa callback without CheckoutRequestID');
      return { updated: 0, status: 'FAILED' };
    }

    const status = resultCode === 0 ? 'SUCCESS' : 'FAILED';

    const transaction = await this.prisma.mpesaTransaction.updateMany({
      where: { checkoutRequestId },
      data: { amount, receipt, status }
    });

    this.logger.log(`M-Pesa callback processed for checkout ${checkoutRequestId} phone ${phone}`);

    return { updated: transaction.count, status };
  }

  async verifyPayment(receipt: string) {
    const transaction = await this.prisma.mpesaTransaction.findFirst({ where: { receipt } });
    return transaction;
  }
}
