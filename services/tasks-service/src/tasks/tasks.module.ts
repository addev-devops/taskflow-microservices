import { Module } from '@nestjs/common';

import { TasksService } from './tasks.service.js';
import { TasksController } from './tasks.controller.js';

import { PrismaModule } from '../prisma/prisma.module.js';
import { UsersClientModule } from '../clients/users/users.client.module.js';


@Module({
  imports: [PrismaModule, UsersClientModule],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
