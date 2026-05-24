import { Field, InputType } from '@nestjs/graphql';
import { Transform } from 'class-transformer';
import {
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

import { US_STATES } from '../constants/us-states';

@InputType()
export class PropertyFilterInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  city?: string;

  @Field({ nullable: true })
  @IsOptional()
  @Transform(({ value }) => value?.toUpperCase())
  @IsIn(US_STATES)
  state?: string;

  @Field({ nullable: true })
  @IsOptional()
  @Matches(/^\d{5}$/)
  zipCode?: string;
}
