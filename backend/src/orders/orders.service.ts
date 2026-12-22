import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}
  list(userId: string) { return this.prisma.order.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }); }
  create(userId: string, data: { customer: string; service: string; weightKg: number; pricePerKg: number; notes?: string }) {
    const totalPrice = Math.round(data.weightKg * data.pricePerKg);
    return this.prisma.order.create({ data: { ...data, totalPrice, userId } });
  }
  update(userId: string, id: string, data: { status?: 'MENUNGGU'|'DIPROSES'|'SELESAI'|'DIAMBIL'; notes?: string }) {
    return this.prisma.order.update({ where: { id, userId }, data });
  }
  remove(userId: string, id: string) { return this.prisma.order.delete({ where: { id, userId } }); }
}
