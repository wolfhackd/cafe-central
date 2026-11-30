import { Module } from "@nestjs/common";
import { PaymentController } from "./payment.controller.js";
import { PrismaModule } from "../../prisma/prisma.module.js";
import { PaymentService } from "./payment.service.js";
import { PaymentRepository } from "./payment.repository.js";
import { OrderModule } from "../order/order.module.js";
import { CashStrategy } from "./strategies/cash.strategy.js";
import { PaymentStrategyFactory } from "./strategies/payment-strategy.factory.js";
import { PixStrategy } from "./strategies/pix.strategy.js";
import { DebitCardStrategy } from "./strategies/debit-card.strategy.js";
import { CreditCardStrategy } from "./strategies/credit-card.strategy.js";

@Module({
    controllers: [PaymentController],
    imports: [PrismaModule, OrderModule],
    providers: [PaymentService, PaymentRepository,CashStrategy,PixStrategy,DebitCardStrategy,CreditCardStrategy,PaymentStrategyFactory],
    exports: [PaymentService],
})
export class PaymentModule {}