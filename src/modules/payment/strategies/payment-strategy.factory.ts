import { BadRequestException, Injectable } from "@nestjs/common";
import type { PaymentMethod } from "../interfaces.js";
import { CashStrategy } from "./cash.strategy.js";
import type { PaymentStrategy } from "./payment-strategy.interface.js";


@Injectable()
export class PaymentStrategyFactory {
    constructor(
        private readonly cashStrategy: CashStrategy,
    ){}

    getStrategy(method: PaymentMethod): PaymentStrategy{
        switch(method){
            case "CASH":
                return this.cashStrategy;
            default:
                throw new BadRequestException(`Payment method is not supported: ${method}`);
        }
    }
}