import { Module } from "@nestjs/common";
import { PaymentController } from "./payment.controller.js";
import { PaymentService } from "./payment.service.js";
import { OrderModule } from "../order/order.module.js";
import { CashStrategy } from "./strategies/cash.strategy.js";
import { PaymentStrategyFactory } from "./strategies/payment-strategy.factory.js";
import { PixStrategy } from "./strategies/pix.strategy.js";
import { DebitCardStrategy } from "./strategies/debit-card.strategy.js";
import { CreditCardStrategy } from "./strategies/credit-card.strategy.js";

@Module({
    controllers: [PaymentController],
    imports: [OrderModule],
    providers: [PaymentService,CashStrategy,PixStrategy,DebitCardStrategy,CreditCardStrategy,PaymentStrategyFactory],
    exports: [PaymentService],
})
export class PaymentModule {}