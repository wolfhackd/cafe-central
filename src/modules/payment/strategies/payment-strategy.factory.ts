import { BadRequestException, Injectable } from "@nestjs/common";
import type { PaymentMethod } from "../interfaces.js";
import { CashStrategy } from "./cash.strategy.js";
import type { PaymentStrategy } from "./payment-strategy.interface.js";
import { PixStrategy } from "./pix.strategy.js";


@Injectable()
export class PaymentStrategyFactory {
    constructor(
        private readonly cashStrategy: CashStrategy,
        private readonly pixStrategy: PixStrategy,
    ){}

    getStrategy(method: PaymentMethod): PaymentStrategy{
        switch(method){
            case "CASH":
                return this.cashStrategy;
            case "PIX":
                return this.pixStrategy;
            default:
                throw new BadRequestException(`Payment method is not supported: ${method}`);
        }
    }
}