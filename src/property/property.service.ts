import { Injectable } from '@nestjs/common';
import { Property as PropertyEntity } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { WeatherstackService } from '../weatherstack/weatherstack.service';
import { CreatePropertyInput } from './create-property.input';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly weatherstack: WeatherstackService,
  ) {}

  async findAll(): Promise<PropertyEntity[]> {
    return this.prisma.property.findMany();
  }

  async findOne(id: string): Promise<PropertyEntity | null> {
    return this.prisma.property.findUnique({ where: { id } });
  }

  async create(input: CreatePropertyInput): Promise<PropertyEntity> {
    const { current, lat, lon } = await this.weatherstack.fetchByAddress(
      input.street,
      input.city,
      input.state,
      input.zipCode,
    );

    return this.prisma.property.create({
      data: { ...input, lat, long: lon, weatherData: current as object },
    });
  }

  async delete(id: string): Promise<PropertyEntity> {
    return this.prisma.property.delete({ where: { id } });
  }
}
