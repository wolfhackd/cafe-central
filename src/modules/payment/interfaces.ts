import { IsIn, IsUUID } from "class-validator";

export type PaymentStatus = 'PENDING' | 'PAID' | 'CANCELLED' | 'FAILED'| 'REFUNDED';
export type PaymentMethod = 'CREDIT_CARD' | 'DEBIT_CARD' | 'PIX' | 'CASH';

export class PaymentCreateDto {
    @IsUUID()
    orderId!: string;

    @IsIn(['CREDIT_CARD', 'DEBIT_CARD', 'PIX', 'CASH'])
    paymentMethod!: PaymentMethod;
}

export interface Payment {
    paymentId: string;
    paymentMethod: PaymentMethod;
    amount: string;
    status: PaymentStatus;
    createdAt: Date;
    paidAt: Date | null;
}

export interface PaymentCreateInterface {
    paymentId: string;
    paymentMethod: PaymentMethod;
    amount: string;
    status: PaymentStatus;
}