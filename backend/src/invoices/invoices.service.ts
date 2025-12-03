import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class InvoicesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string, pagination: PaginationDto) {
    const [items, total] = await Promise.all([
      this.prisma.invoice.findMany({
        where: { userId },
        orderBy: { issuedAt: 'desc' },
        skip: pagination.skip,
        take: pagination.limit,
      }),
      this.prisma.invoice.count({ where: { userId } }),
    ]);

    return {
      data: items,
      meta: {
        total,
        page: pagination.page ?? 1,
        limit: pagination.limit ?? 10,
      },
    };
  }

  async findOne(userId: string, invoiceId: string) {
    const invoice = await this.prisma.invoice.findFirst({
      where: { id: invoiceId, userId },
    });

    if (!invoice) {
      throw new NotFoundException('Invoice not found');
    }

    return invoice;
  }

  async download(userId: string, invoiceId: string) {
    const invoice = await this.findOne(userId, invoiceId);
    const pdfContents = `Invoice ${invoice.number} - Amount ${invoice.amount}`;
    const base64 = Buffer.from(pdfContents).toString('base64');

    return {
      filename: `${invoice.number}.pdf`,
      mimeType: 'application/pdf',
      base64,
    };
  }
}
