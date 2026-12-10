import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PaymentRepository } from "./payment.repository.js";
import { OrderRepository } from "../order/order.repository.js";
import type { Payment, PaymentCreateDto, PaymentCreateInterface } from "./interfaces.js";
import { PaymentStrategyFactory } from "./strategies/payment-strategy.factory.js";



@Injectable()
export class PaymentService {
    constructor(
        private readonly paymentRepository: PaymentRepository,
        private readonly orderRepository: OrderRepository,
        private readonly paymentStrategyFactory: PaymentStrategyFactory,
    ){}

    async createPayment(createPaymentDto: PaymentCreateDto): Promise<Payment> {

        const order = await this.orderRepository.findOrderById(createPaymentDto.orderId);
        if(!order){
            throw new NotFoundException('Order not found');
        }

        const existingPayment = await this.paymentRepository.findPaymentByOrderId(createPaymentDto.orderId);

        if(existingPayment){
            if (
                existingPayment.status === 'PENDING'
                && existingPayment.paymentMethod === createPaymentDto.paymentMethod
            ) {
                return existingPayment;
            }

            throw new ConflictException('A payment already exists for this order');
        }

        const strategy = this.paymentStrategyFactory.getStrategy(createPaymentDto.paymentMethod);
        const paymentInformation: PaymentCreateInterface = {
            paymentId: order.id,
            paymentMethod: createPaymentDto.paymentMethod,
            amount: order.totalAmount,
            status: 'PENDING',
        };
        const paymentExecution = await strategy.execute(paymentInformation);

        return this.paymentRepository.createPayment(paymentExecution);
    }
    
    async confirmPayment(orderId: string): Promise<Payment | null> {
        return this.paymentRepository.confirmPayment(orderId);
    }

    async cancelPayment(orderId: string): Promise<Payment | null> {
        return this.paymentRepository.cancelPayment(orderId);
    }
}

