import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

import { WeatherData } from './weather-data.model';

@ObjectType()
export class Property {
  @Field(() => ID)
  id: string;

  @Field({ description: 'street the property is located at' })
  street: string;

  @Field()
  city: string;

  @Field()
  state: string;

  @Field()
  zipCode: string;

  @Field(() => Float, { nullable: true })
  lat: number | null;

  @Field(() => Float, { nullable: true })
  long: number | null;

  @Field(() => WeatherData, { nullable: true })
  weatherData: WeatherData | null;

  @Field()
  createdAt: Date;
}
