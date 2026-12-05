import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { PaymentService } from "./payment.service.js";
import { PaymentCreateDto } from "./interfaces.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { Roles } from "../auth/decorator/role.decorators.js";
import { Role } from "../auth/enums/role.enum.js";



@Controller('payment')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentController {
    constructor(private readonly paymentService: PaymentService){}

    @Post('create')
    @Roles(Role.ADMIN, Role.EMPLOYEE)
    async createPayment(@Body() createPaymentDto: PaymentCreateDto){
        return this.paymentService.createPayment(createPaymentDto);
    }

    @Post('confirm')
    @Roles(Role.ADMIN, Role.EMPLOYEE)
    async confirmPayment(@Body() dto: {orderId: string}){
        return this.paymentService.confirmPayment(dto.orderId);
    }
    //Para resolver o problema de reembolso eu deveria criar um endpoint para reembolso, mas como não foi pedido, não vou fazer.
}