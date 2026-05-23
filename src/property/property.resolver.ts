import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';

import { CreatePropertyInput } from './create-property.input';
import { Property } from './property.model';
import { PropertyService } from './property.service';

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
}
