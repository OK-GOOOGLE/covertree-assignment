import type { Property as PropertyEntity } from '@prisma/client';
import { Args, ID, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';

import { CreatePropertyInput } from './create-property.input';
import { PropertyService } from './property.service';
import { Property } from './models/property.model';
import { WeatherData } from './models/weather-data.model';

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) {}

  @Query(() => [Property], { name: 'properties' })
  findAll() {
    return this.propertyService.findAll();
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

  @ResolveField('weatherData', () => WeatherData)
  resolveWeatherData(@Parent() property: PropertyEntity): WeatherData {
    return property.weatherData as unknown as WeatherData;
  }
}
