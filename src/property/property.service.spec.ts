import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { WeatherstackService } from '../weatherstack/weatherstack.service';
import { PaginationInput } from './dto/pagination.input';
import { SortOrder } from './dto/property-sort.input';
import { PropertyService } from './property.service';

const mockWeatherResult = {
  lat: 40.748,
  lon: -73.985,
  current: { temperature: 22, humidity: 55 },
};

const mockProperty = {
  id: 'cuid1',
  street: '350 Fifth Ave',
  city: 'New York',
  state: 'NY',
  zipCode: '10118',
  lat: 40.748,
  long: -73.985,
  weatherData: mockWeatherResult.current,
  createdAt: new Date(),
};

const createInput = {
  street: '350 Fifth Ave',
  city: 'New York',
  state: 'NY',
  zipCode: '10118',
};

const page = (p: number, size: number): PaginationInput =>
  Object.assign(new PaginationInput(), { page: p, pageSize: size });

describe('PropertyService', () => {
  let service: PropertyService;
  let prisma: { property: Record<string, jest.Mock> };
  let weatherstack: { fetchByAddress: jest.Mock };

  beforeEach(async () => {
    prisma = {
      property: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
      },
    };
    weatherstack = { fetchByAddress: jest.fn() };

    const module = await Test.createTestingModule({
      providers: [
        PropertyService,
        { provide: PrismaService, useValue: prisma },
        { provide: WeatherstackService, useValue: weatherstack },
      ],
    }).compile();

    service = module.get(PropertyService);
  });

  describe('findAll', () => {
    beforeEach(() => prisma.property.findMany.mockResolvedValue([]));

    it('passes correct take/skip based on page and pageSize', async () => {
      await service.findAll(page(3, 10));
      expect(prisma.property.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ take: 10, skip: 20 }),
      );
    });

    it('passes empty where when filter is omitted', async () => {
      await service.findAll(page(1, 20));
      expect(prisma.property.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: {} }),
      );
    });

    it('builds city contains/insensitive when city filter is provided', async () => {
      await service.findAll(page(1, 20), { city: 'New' });
      expect(prisma.property.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { city: { contains: 'New', mode: 'insensitive' } },
        }),
      );
    });

    it('builds zipCode exact match when zipCode filter is provided', async () => {
      await service.findAll(page(1, 20), { zipCode: '10118' });
      expect(prisma.property.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { zipCode: '10118' } }),
      );
    });

    it('applies default orderBy createdAt desc when sort is omitted', async () => {
      await service.findAll(page(1, 20));
      expect(prisma.property.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ orderBy: { createdAt: SortOrder.DESC } }),
      );
    });
  });

  describe('create', () => {
    it('stores lat/long/weatherData when Weatherstack succeeds', async () => {
      weatherstack.fetchByAddress.mockResolvedValue(mockWeatherResult);
      prisma.property.create.mockResolvedValue(mockProperty);

      await service.create(createInput);

      expect(prisma.property.create).toHaveBeenCalledWith({
        data: {
          ...createInput,
          lat: mockWeatherResult.lat,
          long: mockWeatherResult.lon,
          weatherData: mockWeatherResult.current,
        },
      });
    });

    it('creates property with null weather fields when Weatherstack throws', async () => {
      weatherstack.fetchByAddress.mockRejectedValue(new Error('network error'));
      prisma.property.create.mockResolvedValue({
        ...mockProperty,
        lat: null,
        long: null,
        weatherData: null,
      });

      await service.create(createInput);

      expect(prisma.property.create).toHaveBeenCalledWith({
        data: {
          ...createInput,
          lat: null,
          long: null,
          weatherData: Prisma.DbNull,
        },
      });
    });

    it('creates property when Weatherstack throws InternalServerErrorException (API error)', async () => {
      weatherstack.fetchByAddress.mockRejectedValue(
        new InternalServerErrorException('Weatherstack error: invalid api key'),
      );
      prisma.property.create.mockResolvedValue({
        ...mockProperty,
        lat: null,
        long: null,
        weatherData: null,
      });

      await service.create(createInput);

      expect(prisma.property.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          lat: null,
          long: null,
          weatherData: Prisma.DbNull,
        }),
      });
    });
  });

  describe('delete', () => {
    it('calls prisma delete with correct id', async () => {
      prisma.property.delete.mockResolvedValue(mockProperty);
      await service.delete('cuid1');
      expect(prisma.property.delete).toHaveBeenCalledWith({
        where: { id: 'cuid1' },
      });
    });

    it('throws NotFoundException when Prisma returns P2025', async () => {
      prisma.property.delete.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('Record not found', {
          code: 'P2025',
          clientVersion: '7.0.0',
        }),
      );
      await expect(service.delete('nonexistent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findOne', () => {
    it('calls findUnique with correct id and returns result', async () => {
      prisma.property.findUnique.mockResolvedValue(mockProperty);
      const result = await service.findOne('cuid1');
      expect(prisma.property.findUnique).toHaveBeenCalledWith({
        where: { id: 'cuid1' },
      });
      expect(result).toBe(mockProperty);
    });
  });
});
