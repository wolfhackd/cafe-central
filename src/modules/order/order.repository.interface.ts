
import type { Order } from "./interfaces.ts";


export interface OrderRepositoryInterface {
    createOrder(): Promise<Order>;
    findOpenOrders(): Promise<Order[]>;
    findOrderById(orderId: string): Promise<Order | null>;
    deleteOrder(orderId: string): Promise<boolean>;
    cancelOrder(orderId: string, cancelReason: string, cancelledBy: string): Promise<Order | null>;
}