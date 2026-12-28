import { Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';

import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { AssignTaskDto } from './dto/assign-task.dto.js';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto.js';

import { UsersClient } from '../clients/users/users.client.js';

@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService,
    private readonly usersClient: UsersClient,
  ) {}

  private async validateActiveUser(userId: string): Promise<void> {
    const user = await this.usersClient.findOne(userId);

    if (!user) {
      throw new UnprocessableEntityException(`User ${userId} does not exist`);
    }

    if (user.status !== 'ACTIVE') {
      throw new UnprocessableEntityException(`User ${userId} is not active`);
    }
  }

  async create(createTaskDto: CreateTaskDto) {
    const { createdById, assigneeId } = createTaskDto;

    const userIds = new Set([createdById]);

    if (assigneeId) {
      userIds.add(assigneeId);
    }

    await Promise.all(
      [...userIds].map((userId) => this.validateActiveUser(userId)),
    );

    return this.prisma.task.create({
      data: {
        ...createTaskDto,
        dueDate: createTaskDto.dueDate ? new Date(createTaskDto.dueDate) : undefined,
      },
    });
  }

  findAll() {
    return this.prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }

    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    try {
      return await this.prisma.task.update({
        where: { id },
        data: {
          ...dto,
          dueDate:
            dto.dueDate === null
              ? null
              : dto.dueDate
                ? new Date(dto.dueDate)
                : undefined,
        },
      });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.task.delete({
        where: { id },
      });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async assign(id: string, assignTaskDto: AssignTaskDto) {
    try {
      await this.findOne(id);
      await this.validateActiveUser(assignTaskDto.assigneeId);

      return await this.prisma.task.update({
        where: { id },
        data: {
          assigneeId: assignTaskDto.assigneeId,
        },
      });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async updateStatus(id: string, dto: UpdateTaskStatusDto) {
    try {
      return await this.prisma.task.update({
        where: { id },
        data: {
          status: dto.status,
        },
      });
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  private handlePrismaError(error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new NotFoundException('Task not found');
    }

    throw error;
  }
}
