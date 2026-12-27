import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { UsersClient } from './users.client.js';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.getOrThrow<string>('USERS_SERVICE_URL'),
        timeout: configService.getOrThrow<number>('USERS_SERVICE_TIMEOUT'),
      }),
    }),
  ],
  providers: [UsersClient],
  exports: [UsersClient],
})
export class UsersClientModule {}
