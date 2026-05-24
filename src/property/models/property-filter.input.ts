import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, Length, Matches } from 'class-validator';

@InputType()
export class PropertyFilterInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  city?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @Length(2, 2)
  state?: string;

  @Field({ nullable: true })
  @IsOptional()
  @Matches(/^\d{5}$/)
  zipCode?: string;
}
