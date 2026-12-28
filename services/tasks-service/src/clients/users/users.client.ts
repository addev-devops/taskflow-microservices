import {
  BadGatewayException,
  GatewayTimeoutException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

import type { UserResponse } from './interfaces/user-response.interface.js';

import { isAxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';


@Injectable()
export class UsersClient {
  constructor(private readonly httpService: HttpService) {}

  async findOne(id: string): Promise<UserResponse | null> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<UserResponse>(`/users/${id}`),
      );

      return response.data;
    } catch (error: unknown) {
      if (!isAxiosError(error)) {
        throw error;
      }

      console.log({
        code: error.code,
        message: error.message,
        status: error.response?.status,
      });

      // Usuario inexistente
      if (error.response?.status === 404) return null;
      

      // Timeout
      if (
        error.code === 'ECONNABORTED' ||
        error.code === 'ETIMEDOUT'
      ) {
        throw new GatewayTimeoutException(
          'Users Service request timed out',
        );
      }

      // Servicio no disponible
      if (
        (error.request && !error.response) ||
        error.response?.status === 503
      ) {
        throw new ServiceUnavailableException(
          'Users Service is unavailable',
        );
      }

      // Otros errores de comunicación HTTP
      throw new BadGatewayException(
        'Unexpected response from Users Service',
      );
    }
  }
}
