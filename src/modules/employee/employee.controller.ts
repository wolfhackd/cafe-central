import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { CreateEmployeeInput, Employee } from "./interfaces.js";
import { EmployeeService } from "./employee.service.js";
import { Role } from "../auth/enums/role.enum.js";
import { Roles } from "../auth/decorator/role.decorators.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";



@Controller('employee')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}

    @Post('create')
    @Roles(Role.ADMIN)
    async createEmployee(@Body() body:CreateEmployeeInput): Promise<Employee>  {
        return this.employeeService.createEmployee(body)
    }
}