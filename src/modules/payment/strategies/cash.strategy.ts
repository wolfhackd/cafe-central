import { Injectable } from "@nestjs/common";
import type { Payment, PaymentCreateInterface } from "../interfaces.js";
import type { PaymentStrategy } from "./payment-strategy.interface.js";


@Injectable()
export class CashStrategy implements PaymentStrategy {
    async execute(input: PaymentCreateInterface): Promise<Payment> {
        // Lógica para pagar em dinheiro
        return {
            paymentId: input.paymentId,
            paymentMethod: 'CASH',
            amount: input.amount,
            status: 'PENDING',
            createdAt: new Date(),
            paidAt: null,
        };
    }
}