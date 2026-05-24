import type { Property as PropertyEntity } from '@prisma/client';
import {
  Args,
  ID,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';

import { CreatePropertyInput } from './dto/create-property.input';
import { PaginationInput } from './dto/pagination.input';
import { PropertyFilterInput } from './dto/property-filter.input';
import { PropertySortInput } from './dto/property-sort.input';
import { PropertyService } from './property.service';
import { Property } from './models/property.model';
import { WeatherData } from './models/weather-data.model';

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) {}

  @Query(() => [Property], { name: 'properties' })
  findAll(
    @Args('pagination', { type: () => PaginationInput, nullable: true })
    pagination?: PaginationInput,
    @Args('filter', { type: () => PropertyFilterInput, nullable: true })
    filter?: PropertyFilterInput,
    @Args('sort', { type: () => PropertySortInput, nullable: true })
    sort?: PropertySortInput,
  ) {
    return this.propertyService.findAll(
      pagination ?? new PaginationInput(),
      filter,
      sort,
    );
  }

  @Query(() => Property, { name: 'property', nullable: true })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.propertyService.findOne(id);
  }

  @Mutation(() => Property)
  createProperty(@Args('input') input: CreatePropertyInput) {
    return this.propertyService.create(input);
  }

  @Mutation(() => Property)
  deleteProperty(@Args('id', { type: () => ID }) id: string) {
    return this.propertyService.delete(id);
  }

  @ResolveField('weatherData', () => WeatherData, { nullable: true })
  resolveWeatherData(@Parent() property: PropertyEntity): WeatherData | null {
    return property.weatherData as WeatherData | null;
  }
}
