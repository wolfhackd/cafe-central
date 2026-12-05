import { Module } from '@nestjs/common';
import { OrderItemController } from './orderItem.controller.js';
import { OrderItemRepository } from './orderItem.repository.js';
import { OrderItemService } from './orderItem.service.js';
import { PrismaModule } from '../../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [OrderItemController],
  providers: [OrderItemService, OrderItemRepository],
})
export class OrderItemModule {}
