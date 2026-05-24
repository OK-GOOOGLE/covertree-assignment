import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

import {
  WeatherstackResponse,
  WeatherstackResult,
} from './types/weatherstack.types';

@Injectable()
export class WeatherstackService {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(configService: ConfigService) {
    this.apiKey = configService.getOrThrow<string>('WEATHERSTACK_API_KEY');
    this.baseUrl = configService.getOrThrow<string>('WEATHERSTACK_BASE_URL');
  }

  async fetchByAddress(
    street: string,
    city: string,
    state: string,
    zipCode: string,
  ): Promise<WeatherstackResult> {
    const query = `${street}, ${city}, ${state} ${zipCode}, US`;

    try {
      const { data } = await axios.get<WeatherstackResponse>(
        `${this.baseUrl}/current`,
        {
          params: { access_key: this.apiKey, query },
        },
      );

      if (data.error) {
        throw new InternalServerErrorException(
          `Weatherstack error: ${data.error.info}`,
        );
      }

      return {
        current: data.current,
        lat: parseFloat(data.location.lat),
        lon: parseFloat(data.location.lon),
      };
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new ServiceUnavailableException('Weatherstack is unavailable');
    }
  }
}
