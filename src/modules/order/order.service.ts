import { Injectable } from "@nestjs/common";
import { OrderRepository } from "./order.repository.js";
import { Order } from "./interfaces.js";

@Injectable()
export class OrderService {
    constructor(private readonly orderRepository: OrderRepository){}

    async createOrder(): Promise<Order>{
        return this.orderRepository.createOrder()
    }

    async findOpenOrders(): Promise<Order[]> {
        return this.orderRepository.findOpenOrders();
    }

    async findOrderById(id:string): Promise<Order| null>{
        return this.orderRepository.findOrderById(id);
    }

    async deleteOrder(id:string): Promise<void>{
        return this.orderRepository.deleteOrder(id);
    }
}