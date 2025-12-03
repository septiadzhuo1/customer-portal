import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MarkReadDto } from './dto/mark-read.dto';

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markRead(userId: string, dto: MarkReadDto) {
    await this.prisma.notification.updateMany({
      where: { userId, id: { in: dto.ids } },
      data: { read: true, readAt: new Date() },
    });

    return { message: 'Notifications updated' };
  }

  async markAllRead(userId: string) {
    await this.prisma.notification.updateMany({ where: { userId, read: false }, data: { read: true, readAt: new Date() } });
    return { message: 'All notifications marked as read' };
  }
}
