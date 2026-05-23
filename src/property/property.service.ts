import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreatePropertyInput } from './create-property.input';
import { Property } from './property.model';

@Injectable()
export class PropertyService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Property[]> {
    return this.prisma.property.findMany();
  }

  async findOne(id: string): Promise<Property | null> {
    return this.prisma.property.findUnique({ where: { id } });
  }

  async create(input: CreatePropertyInput): Promise<Property | undefined> {
    console.log('RECEIVED:', input);
    console.log('[WeatherstackService.fetchByAddress]', input.street, input.city, input.state, input.zipCode);

    const lat = 0;
    const lon = 0;
    const weatherData = { placeholder: true };

    return this.prisma.property.create({
      data: {
        ...input,
        lat,
        long: lon,
        weatherData,
      },
    });
  }

  async delete(id: string): Promise<Property> {
    return this.prisma.property.delete({ where: { id } });
  }
}
