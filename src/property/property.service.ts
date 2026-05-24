import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Property as PropertyEntity } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { WeatherstackService } from '../weatherstack/weatherstack.service';
import { CreatePropertyInput } from './dto/create-property.input';
import { PaginationInput } from './dto/pagination.input';
import { PropertyFilterInput } from './dto/property-filter.input';
import { PropertySortInput, SortOrder } from './dto/property-sort.input';
import { WeatherstackResult } from '../weatherstack/types/weatherstack.types';

const PRISM_ERR_RECORD_NOT_FOUND = 'P2025';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly weatherstack: WeatherstackService,
  ) {}

  async findAll(
    { page, pageSize }: PaginationInput,
    filter?: PropertyFilterInput,
    sort?: PropertySortInput,
  ): Promise<PropertyEntity[]> {
    const where: Prisma.PropertyWhereInput = {
      ...(filter?.city && {
        city: { contains: filter.city, mode: 'insensitive' },
      }),
      ...(filter?.state && { state: filter.state }),
      ...(filter?.zipCode && { zipCode: filter.zipCode }),
    };

    return this.prisma.property.findMany({
      where,
      take: pageSize,
      skip: (page - 1) * pageSize,
      orderBy: { [sort?.field ?? 'createdAt']: sort?.order ?? SortOrder.DESC },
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
      // discuss property creation without coordinates
      console.warn(
        'Weatherstack service is  unavailable - creating property without weather and coordinate fields',
      );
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
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === PRISM_ERR_RECORD_NOT_FOUND
      ) {
        throw new NotFoundException(`Property ${id} not found`);
      }
      throw error;
    }
  }
}
