import { Injectable } from "@nestjs/common";
import type { Payment, PaymentCreateInterface } from "../interfaces.js";
import type { PaymentStrategy } from "./payment-strategy.interface.js";


@Injectable()
export class CreditCardStrategy implements PaymentStrategy {
    async execute(input: PaymentCreateInterface): Promise<Payment> {
        return {
            paymentId: input.paymentId,
            paymentMethod: 'CREDIT_CARD',
            amount: input.amount,
            status: 'PENDING',
            createdAt: new Date(),
            paidAt: null,
        };
    }
}