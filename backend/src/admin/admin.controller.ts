import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { PaginationDto } from '../common/dto/pagination.dto';
import { AdminService } from './admin.service';
import { UpdateUserAdminDto } from './dto/update-user-admin.dto';
import { CreatePromoDto } from './dto/create-promo.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('users')
  listUsers(@Query() pagination: PaginationDto, @Query('search') search?: string) {
    return this.adminService.listUsers(pagination, search);
  }

  @Patch('users/:id')
  updateUser(
    @CurrentUser() user: any,
    @Param('id') id: string,
    @Body() dto: UpdateUserAdminDto,
  ) {
    return this.adminService.updateUser(id, dto, user.userId);
  }

  @Post('promos')
  createPromo(@CurrentUser() user: any, @Body() dto: CreatePromoDto) {
    return this.adminService.createPromo(dto, user.userId);
  }
}
