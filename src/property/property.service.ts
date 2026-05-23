import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { WeatherstackService } from '../weatherstack/weatherstack.service';
import { CreatePropertyInput } from './create-property.input';
import { Property } from './property.model';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly weatherstack: WeatherstackService,
  ) {}

  async findAll(): Promise<Property[]> {
    return this.prisma.property.findMany();
  }

  async findOne(id: string): Promise<Property | null> {
    return this.prisma.property.findUnique({ where: { id } });
  }

  async create(input: CreatePropertyInput): Promise<Property> {
    const { current, lat, lon } = await this.weatherstack.fetchByAddress(
      input.street,
      input.city,
      input.state,
      input.zipCode,
    );

    return this.prisma.property.create({
      data: {
        ...input,
        lat,
        long: lon,
        weatherData: current,
      },
    });
  }

  async delete(id: string): Promise<Property> {
    return this.prisma.property.delete({ where: { id } });
  }
}
