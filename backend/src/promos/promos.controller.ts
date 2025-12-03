import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ApplyPromoDto } from './dto/apply-promo.dto';
import { PromosService } from './promos.service';

@UseGuards(JwtAuthGuard)
@Controller('promos')
export class PromosController {
  constructor(private readonly promosService: PromosService) {}

  @Post('apply')
  apply(@CurrentUser() user: any, @Body() dto: ApplyPromoDto) {
    return this.promosService.apply(user.userId, dto);
  }
}
