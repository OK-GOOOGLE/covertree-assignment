import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Property as PropertyEntity } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { WeatherstackService } from '../weatherstack/weatherstack.service';
import { CreatePropertyInput } from './create-property.input';
import { WeatherstackResult } from '../weatherstack/types/weatherstack.types';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly weatherstack: WeatherstackService,
  ) {}

  async findAll(page: number, pageSize: number): Promise<PropertyEntity[]> {
    return this.prisma.property.findMany({
      take: pageSize,
      skip: (page - 1) * pageSize,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<PropertyEntity | null> {
    return this.prisma.property.findUnique({ where: { id } });
  }

  async create(input: CreatePropertyInput): Promise<PropertyEntity> {
    let weather: WeatherstackResult | null = null;

    try {
      weather = await this.weatherstack.fetchByAddress(
        input.street,
        input.city,
        input.state,
        input.zipCode,
      );
    } catch {
      console.warn('Weatherstack service is  unavailable - creating property without weather and coordinate fields');
    }

    return this.prisma.property.create({
      data: {
        ...input,
        lat: weather?.lat ?? null,
        long: weather?.lon ?? null,
        weatherData: weather ? (weather.current as object) : Prisma.DbNull,
      },
    });
  }

  async delete(id: string): Promise<PropertyEntity> {
    try {
      return await this.prisma.property.delete({ where: { id } });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(`Property ${id} not found`);
      }
      throw error;
    }
  }
}
