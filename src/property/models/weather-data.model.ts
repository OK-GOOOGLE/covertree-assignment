import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class WeatherData {
  @Field()
  observation_time: string;

  @Field(() => Float)
  temperature: number;

  @Field(() => Int)
  weather_code: number;

  @Field(() => [String])
  weather_icons: string[];

  @Field(() => [String])
  weather_descriptions: string[];

  @Field(() => Float)
  wind_speed: number;

  @Field(() => Int)
  wind_degree: number;

  @Field()
  wind_dir: string;

  @Field(() => Int)
  pressure: number;

  @Field(() => Float)
  precip: number;

  @Field(() => Int)
  humidity: number;

  @Field(() => Int)
  cloudcover: number;

  @Field(() => Float)
  feelslike: number;

  @Field(() => Int)
  uv_index: number;

  @Field(() => Int)
  visibility: number;

  @Field()
  is_day: string;
}
