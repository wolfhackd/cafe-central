import { Test } from "@nestjs/testing";
import { OrderService } from "../order/order.service.js";
import { PaymentRepository } from "./payment.repository.js";
import { PaymentService } from "./payment.service.js";
import { PaymentStrategyFactory } from "./strategies/payment-strategy.factory.js";

describe("PaymentService", () => {
    it("executes the selected strategy and persists its payment", async () => {
        const order = {
            id: "550e8400-e29b-41d4-a716-446655440000",
            totalAmount: "12.50",
        };
        const payment = {
            paymentId: order.id,
            paymentMethod: "CASH" as const,
            amount: order.totalAmount,
            status: "PENDING" as const,
            createdAt: new Date(),
            paidAt: null,
        };
        const strategy = {
            execute: vi.fn().mockResolvedValue(payment),
        };
        const paymentStrategyFactory = {
            getStrategy: vi.fn().mockReturnValue(strategy),
        };
        const paymentRepository = {
            findPaymentByOrderId: vi.fn().mockResolvedValue(null),
            createPayment: vi.fn().mockResolvedValue(payment),
        };
        const orderService = {
            findOrderById: vi.fn().mockResolvedValue(order),
        };
        const module = await Test.createTestingModule({
            providers: [
                PaymentService,
                { provide: PaymentRepository, useValue: paymentRepository },
                { provide: OrderService, useValue: orderService },
                { provide: PaymentStrategyFactory, useValue: paymentStrategyFactory },
            ],
        }).compile();
        const service = module.get(PaymentService);

        const result = await service.createPayment({
            orderId: order.id,
            paymentMethod: "CASH",
        });

        expect(paymentStrategyFactory.getStrategy).toHaveBeenCalledWith("CASH");
        expect(strategy.execute).toHaveBeenCalledWith({
            paymentId: order.id,
            paymentMethod: "CASH",
            amount: order.totalAmount,
            status: "PENDING",
        });
        expect(paymentRepository.createPayment).toHaveBeenCalledWith(payment);
        expect(result).toEqual(payment);

        await module.close();
    });

    it("returns an existing pending payment for the same method", async () => {
        const order = {
            id: "550e8400-e29b-41d4-a716-446655440000",
            totalAmount: "12.50",
        };
        const payment = {
            paymentId: order.id,
            paymentMethod: "CASH" as const,
            amount: order.totalAmount,
            status: "PENDING" as const,
            createdAt: new Date(),
            paidAt: null,
        };
        const paymentRepository = {
            findPaymentByOrderId: vi.fn().mockResolvedValue(payment),
            createPayment: vi.fn(),
        };
        const paymentStrategyFactory = {
            getStrategy: vi.fn(),
        };
        const module = await Test.createTestingModule({
            providers: [
                PaymentService,
                { provide: PaymentRepository, useValue: paymentRepository },
                { provide: OrderService, useValue: { findOrderById: vi.fn().mockResolvedValue(order) } },
                { provide: PaymentStrategyFactory, useValue: paymentStrategyFactory },
            ],
        }).compile();
        const service = module.get(PaymentService);

        await expect(service.createPayment({
            orderId: order.id,
            paymentMethod: "CASH",
        })).resolves.toEqual(payment);

        expect(paymentStrategyFactory.getStrategy).not.toHaveBeenCalled();
        expect(paymentRepository.createPayment).not.toHaveBeenCalled();

        await module.close();
    });
});
