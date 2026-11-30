import { BadRequestException, Injectable } from "@nestjs/common";
import type { PaymentMethod } from "../interfaces.js";
import { CashStrategy } from "./cash.strategy.js";
import type { PaymentStrategy } from "./payment-strategy.interface.js";
import { PixStrategy } from "./pix.strategy.js";
import { CreditCardStrategy } from "./credit-card.strategy.js";
import { DebitCardStrategy } from "./debit-card.strategy.js";


@Injectable()
export class PaymentStrategyFactory {
    constructor(
        private readonly cashStrategy: CashStrategy,
        private readonly pixStrategy: PixStrategy,
        private readonly creditCardPaymentStrategy: CreditCardStrategy,
        private readonly debitCardPaymentStrategy: DebitCardStrategy,
    ){}

    getStrategy(method: PaymentMethod): PaymentStrategy{
        switch(method){
            case "CASH":
                return this.cashStrategy;
            case "PIX":
                return this.pixStrategy;
            case "CREDIT_CARD":
                return this.creditCardPaymentStrategy;
            case "DEBIT_CARD":
                return this.debitCardPaymentStrategy;
            default:
                throw new BadRequestException(`Payment method is not supported: ${method}`);
        }
    }
}