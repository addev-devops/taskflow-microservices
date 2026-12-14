import {
  IsUUID,
  IsEnum,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';

import { NotificationType } from '../../generated/prisma/enums.js';

export class CreateNotificationDto {
  @IsUUID()
  recipientId: string;

  @IsEnum(NotificationType)
  type: NotificationType;

  @IsString()
  @MinLength(3)
  @MaxLength(150)
  title: string;

  @IsString()
  @MinLength(3)
  @MaxLength(1000)
  message: string;
}
