import { IsNumber, IsString } from 'class-validator';

export class ApplyPromoDto {
  @IsString()
  code: string;

  @IsNumber()
  total: number;
}
