import { Test } from '@nestjs/testing';

import { CreatePropertyInput } from './dto/create-property.input';
import { PaginationInput } from './dto/pagination.input';
import { PropertyFilterInput } from './dto/property-filter.input';
import { SortField, SortOrder } from './dto/property-sort.input';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

const mockService = {
  findAll: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  delete: jest.fn(),
};

const mockProperty = {
  id: 'cuid1',
  street: '350 Fifth Ave',
  city: 'New York',
  state: 'NY',
  zipCode: '10118',
  lat: 40.748,
  long: -73.985,
  weatherData: { temperature: 22 },
  createdAt: new Date(),
};

describe('PropertyResolver', () => {
  let resolver: PropertyResolver;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module = await Test.createTestingModule({
      providers: [
        PropertyResolver,
        { provide: PropertyService, useValue: mockService },
      ],
    }).compile();

    resolver = module.get(PropertyResolver);
  });

  describe('findAll', () => {
    it('forwards pagination, filter, and sort to service', async () => {
      mockService.findAll.mockResolvedValue([mockProperty]);
      const pagination = Object.assign(new PaginationInput(), {
        page: 2,
        pageSize: 10,
      });
      const filter: PropertyFilterInput = { city: 'New' };
      const sort = { field: SortField.city, order: SortOrder.ASC };

      await resolver.findAll(pagination, filter, sort);

      expect(mockService.findAll).toHaveBeenCalledWith(
        pagination,
        filter,
        sort,
      );
    });
  });

  describe('createProperty', () => {
    it('forwards input to service and returns result', async () => {
      mockService.create.mockResolvedValue(mockProperty);
      const input: CreatePropertyInput = {
        street: '350 Fifth Ave',
        city: 'New York',
        state: 'NY',
        zipCode: '10118',
      };

      const result = await resolver.createProperty(input);

      expect(mockService.create).toHaveBeenCalledWith(input);
      expect(result).toBe(mockProperty);
    });
  });

  describe('deleteProperty', () => {
    it('forwards id to service and returns result', async () => {
      mockService.delete.mockResolvedValue(mockProperty);

      const result = await resolver.deleteProperty('cuid1');

      expect(mockService.delete).toHaveBeenCalledWith('cuid1');
      expect(result).toBe(mockProperty);
    });
  });

  describe('resolveWeatherData', () => {
    it('returns weatherData cast from parent property', () => {
      const result = resolver.resolveWeatherData(mockProperty as any);
      expect(result).toBe(mockProperty.weatherData);
    });

    it('returns null when parent property has no weatherData', () => {
      const result = resolver.resolveWeatherData({
        ...mockProperty,
        weatherData: null,
      } as any);
      expect(result).toBeNull();
    });
  });
});
