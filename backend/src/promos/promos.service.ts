import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ApplyPromoDto } from './dto/apply-promo.dto';

@Injectable()
export class PromosService {
  constructor(private readonly prisma: PrismaService) {}

  async apply(userId: string, dto: ApplyPromoDto) {
    const now = new Date();
    const promo = await this.prisma.promo.findFirst({
      where: {
        code: dto.code,
        isActive: true,
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
        ],
      },
    });

    if (!promo) {
      throw new BadRequestException('Promo code invalid');
    }

    const discount = promo.discountType === 'PERCENT'
      ? (dto.total * Number(promo.discountValue)) / 100
      : Number(promo.discountValue);

    const discountedTotal = Math.max(dto.total - discount, 0);

    return {
      promo,
      discount,
      discountedTotal,
      message: `Promo ${promo.code} applied`,
    };
  }
}
