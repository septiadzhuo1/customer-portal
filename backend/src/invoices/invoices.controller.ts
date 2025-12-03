import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PaginationDto } from '../common/dto/pagination.dto';
import { InvoicesService } from './invoices.service';

@UseGuards(JwtAuthGuard)
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get()
  list(@CurrentUser() user: any, @Query() pagination: PaginationDto) {
    return this.invoicesService.list(user.userId, pagination);
  }

  @Get(':id')
  detail(@CurrentUser() user: any, @Param('id') id: string) {
    return this.invoicesService.findOne(user.userId, id);
  }

  @Get(':id/download')
  download(@CurrentUser() user: any, @Param('id') id: string) {
    return this.invoicesService.download(user.userId, id);
  }
}
