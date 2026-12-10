import { Payment } from "../payment/interfaces";
import { OrderItem } from "./items/interfaces";



export interface Order {
    id: string;
    totalAmount: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
    orderItems?: OrderItem[];
    payment?: Payment | null;
    cancelledAt?: Date | null;
    cancelReason?: string | null;
    cancelledBy?: string | null;
}