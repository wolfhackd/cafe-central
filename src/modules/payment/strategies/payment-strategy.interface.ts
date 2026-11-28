import type { Payment, PaymentCreateInterface } from "../interfaces.js";



export interface PaymentStrategy{
    execute(input: PaymentCreateInterface): Promise<Payment>
}