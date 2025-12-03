import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { FilterBookingsDto } from './dto/filter-bookings.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string, filters: FilterBookingsDto) {
    const where: Prisma.BookingWhereInput = { userId };
    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.dateFrom || filters.dateTo) {
      where.startsAt = {
        ...(filters.dateFrom ? { gte: filters.dateFrom } : {}),
        ...(filters.dateTo ? { lte: filters.dateTo } : {}),
      };
    }

    const [items, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        orderBy: { startsAt: 'desc' },
        skip: filters.skip,
        take: filters.limit,
        include: { promo: true, invoice: true },
      }),
      this.prisma.booking.count({ where }),
    ]);

    return {
      data: items,
      meta: {
        total,
        page: filters.page ?? 1,
        limit: filters.limit ?? 10,
      },
    };
  }

  async findOne(userId: string, bookingId: string) {
    const booking = await this.prisma.booking.findFirst({
      where: { id: bookingId, userId },
      include: { promo: true, invoice: true },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  async create(userId: string, dto: CreateBookingDto) {
    const reference = `BK-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
    let promo;
    let discountApplied = 0;

    if (dto.promoCode) {
      const targetDate = new Date(dto.startsAt);
      promo = await this.prisma.promo.findFirst({
        where: {
          code: dto.promoCode,
          isActive: true,
          AND: [
            { OR: [{ startsAt: null }, { startsAt: { lte: targetDate } }] },
            { OR: [{ endsAt: null }, { endsAt: { gte: targetDate } }] },
          ],
        },
      });

      if (!promo) {
        throw new BadRequestException('Promo code invalid or expired');
      }

      discountApplied = this.calculateDiscount(dto.total, promo.discountType, Number(promo.discountValue));
    }

    const booking = await this.prisma.$transaction(async (tx) => {
      const created = await tx.booking.create({
        data: {
          reference,
          title: dto.title,
          description: dto.description,
          startsAt: new Date(dto.startsAt),
          endsAt: new Date(dto.endsAt),
          total: dto.total - discountApplied,
          userId,
          promoId: promo?.id,
        },
        include: { promo: true },
      });

      if (promo) {
        await tx.promoUsage.create({
          data: {
            promoId: promo.id,
            userId,
            bookingId: created.id,
            discountApplied,
          },
        });
      }

      // Automatically create an invoice for this booking so that
      // the invoices page always reflects current bookings.
      await tx.invoice.create({
        data: {
          number: `INV-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
          userId,
          bookingId: created.id,
          amount: created.total,
          currency: 'IDR',
        },
      });

      return created;
    });

    return booking;
  }

  async cancel(userId: string, bookingId: string, reason?: string) {
    const booking = await this.prisma.booking.findFirst({ where: { id: bookingId, userId } });
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    const cancellableStatuses: BookingStatus[] = [BookingStatus.PENDING, BookingStatus.CONFIRMED];
    if (!cancellableStatuses.includes(booking.status)) {
      throw new BadRequestException('Booking can no longer be cancelled');
    }

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: BookingStatus.CANCELLED,
        cancellationReason: reason,
        cancelledAt: new Date(),
      },
    });
  }

  private calculateDiscount(total: number, type: string, value: number) {
    if (type === 'PERCENT') {
      return (total * value) / 100;
    }
    return value;
  }
}
