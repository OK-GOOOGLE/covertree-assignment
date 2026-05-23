import { Field, InputType } from '@nestjs/graphql';
import { IsString, Length, Matches } from 'class-validator';

@InputType()
export class CreatePropertyInput {
  @Field()
  @IsString()
  street: string;

  @Field()
  @IsString()
  city: string;

  @Field()
  @IsString()
  @Length(2, 2)
  state: string;

  @Field()
  @Matches(/^\d{5}$/)
  zipCode: string;

  weatherData: object; // todo
}
