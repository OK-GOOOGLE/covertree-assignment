import { Field, InputType } from '@nestjs/graphql';
import { Transform } from 'class-transformer';
import { IsIn, IsString, Matches, MaxLength, MinLength } from 'class-validator';

import { US_STATES } from '../constants/us-states';

@InputType()
export class CreatePropertyInput {
  @Field()
  @IsString()
  @MinLength(3)
  @MaxLength(128)
  street: string;

  @Field()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  city: string;

  @Field()
  @Transform(({ value }) => value?.toUpperCase())
  @IsIn(US_STATES)
  state: string;

  @Field()
  @Matches(/^\d{5}$/)
  zipCode: string;
}
