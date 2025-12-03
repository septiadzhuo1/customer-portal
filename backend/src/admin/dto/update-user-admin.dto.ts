import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateUserAdminDto {
  @IsOptional()
  role?: Role;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
