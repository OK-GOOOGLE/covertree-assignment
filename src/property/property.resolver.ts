import type { Property as PropertyEntity } from '@prisma/client';
import { Args, ID, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';

import { CreatePropertyInput } from './create-property.input';
import { PropertyService } from './property.service';
import { Property } from './models/property.model';
import { WeatherData } from './models/weather-data.model';

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) {}

  @Query(() => [Property], { name: 'properties' })
  findAll(
    @Args('page', { type: () => Int, nullable: true, defaultValue: 1 }) page: number,
    @Args('pageSize', { type: () => Int, nullable: true, defaultValue: 20 }) pageSize: number,
  ) {
    return this.propertyService.findAll(page, pageSize);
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
    return property.weatherData as unknown as WeatherData | null;
  }
}
