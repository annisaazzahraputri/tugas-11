import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Module({ imports: [JwtModule.register({ secret: process.env.JWT_SECRET || 'local-only-change-me' })], controllers: [OrdersController], providers: [OrdersService, PrismaService, JwtAuthGuard] })
export class OrdersModule {}
