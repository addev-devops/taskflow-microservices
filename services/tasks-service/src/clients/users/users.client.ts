import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

import type { UserResponse } from './interfaces/user-response.interface.js';

@Injectable()
export class UsersClient {
  constructor(private readonly httpService: HttpService) {}

  async findOne(id: string): Promise<UserResponse> {
    const response = await firstValueFrom(
      this.httpService.get<UserResponse>(`/users/${id}`),
    );

    return response.data;
  }
}
