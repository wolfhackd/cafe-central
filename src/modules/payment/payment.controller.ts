import { Body, Controller, Post } from "@nestjs/common";
import { PaymentService } from "./payment.service.js";
import { PaymentCreateDto } from "./interfaces.js";



@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService){}

    @Post('create')
    async createPayment(@Body() createPaymentDto: PaymentCreateDto){
        return this.paymentService.createPayment(createPaymentDto);
    }

    @Post('confirm')
    async confirmPayment(@Body() dto: {orderId: string}){
        return this.paymentService.confirmPayment(dto.orderId);
    }
    //Para resolver o problema de reembolso eu deveria criar um endpoint para reembolso, mas como não foi pedido, não vou fazer.
}