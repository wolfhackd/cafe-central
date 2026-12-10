import { Module } from "@nestjs/common";
import { PrismaModule } from "../../prisma/prisma.module.js";
import { OrderController } from "./order.controller.js";
import { OrderRepository } from "./order.repository.js";
import { OrderService } from "./order.service.js";
import { PaymentRepository } from "../payment/payment.repository.js";



@Module({
    imports: [PrismaModule],
    controllers: [OrderController],
    providers: [OrderService, OrderRepository, PaymentRepository],
    exports: [OrderService, OrderRepository, PaymentRepository],
})
export class OrderModule {}