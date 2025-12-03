import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto } from '../common/dto/pagination.dto';
import { UpdateUserAdminDto } from './dto/update-user-admin.dto';
import { CreatePromoDto } from './dto/create-promo.dto';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async listUsers(pagination: PaginationDto, search?: string) {
    const where: Prisma.UserWhereInput = search
      ? {
          OR: [
            { email: { contains: search, mode: Prisma.QueryMode.insensitive } },
            {
              profile: {
                firstName: { contains: search, mode: Prisma.QueryMode.insensitive },
              },
            },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        include: { profile: true },
        orderBy: { createdAt: 'desc' },
        skip: pagination.skip,
        take: pagination.limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users.map(({ password, ...rest }) => rest),
      meta: {
        total,
        page: pagination.page ?? 1,
        limit: pagination.limit ?? 10,
      },
    };
  }

  async updateUser(userId: string, dto: UpdateUserAdminDto, actorId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: dto,
      include: { profile: true },
    });

    await this.prisma.auditLog.create({
      data: {
        actorId,
        action: 'ADMIN_USER_UPDATE',
        metadata: {
          targetUserId: userId,
          changes: { ...dto },
        } as Prisma.InputJsonValue,
      },
    });

    const { password, ...safe } = updated as any;
    return safe;
  }

  async createPromo(dto: CreatePromoDto, actorId: string) {
    const promo = await this.prisma.promo.create({
      data: {
        code: dto.code,
        description: dto.description,
        discountType: dto.discountType,
        discountValue: dto.discountValue,
        maxRedeem: dto.maxRedeem,
        startsAt: dto.startsAt ? new Date(dto.startsAt) : null,
        endsAt: dto.endsAt ? new Date(dto.endsAt) : null,
        isActive: dto.isActive ?? true,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        actorId,
        action: 'ADMIN_PROMO_CREATE',
        metadata: {
          promoId: promo.id,
          code: promo.code,
        } as Prisma.InputJsonValue,
      },
    });

    return promo;
  }
}
