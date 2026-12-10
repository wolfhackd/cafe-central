import { Injectable, NotFoundException } from "@nestjs/common";
import { OrderRepository } from "./order.repository.js";
import { Order } from "./interfaces.js";
import { PaymentRepository } from "../payment/payment.repository.js";

@Injectable()
export class OrderService {
    constructor(
        private readonly orderRepository: OrderRepository,
        private readonly paymentRepository: PaymentRepository
    ){}

    async createOrder(): Promise<Order>{
        return this.orderRepository.createOrder()
    }

    async findOpenOrders(): Promise<Order[]> {
        return this.orderRepository.findOpenOrders();
    }

    async findOrderById(id:string): Promise<Order| null> {
        const response = await this.orderRepository.findOrderById(id);
        if(!response || response === null){
            throw new NotFoundException("Order not found");
        }

        return response;
    }

    async deleteOrder(id:string): Promise<void>{
        const deleted = await this.orderRepository.deleteOrder(id);
        if (!deleted) {
            throw new NotFoundException("Order not found");
        }
    }

    async cancelOrder(id:string, cancelReason:string, cancelledBy:string): Promise<string>{
        const order = await this.findOrderById(id);

        if(!order){
            throw new NotFoundException("Order not found");
        }
        
        if(order.status === 'CANCELLED'){
            throw new NotFoundException("Order already cancelled");
        }
        const cancelledOrder = await this.orderRepository.cancelOrder(id, cancelReason, cancelledBy);

        await this.paymentRepository.cancelPayment(id);

        if(!cancelledOrder){
            throw new NotFoundException("Order not found");
        }
        return "Order cancelled successfully";  
    }
}