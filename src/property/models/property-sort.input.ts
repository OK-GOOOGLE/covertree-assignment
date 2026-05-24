import { Field, InputType, registerEnumType } from '@nestjs/graphql';
import { IsEnum, IsOptional } from 'class-validator';

export enum SortField {
  createdAt = 'createdAt',
  city = 'city',
  state = 'state',
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

registerEnumType(SortField, { name: 'SortField' });
registerEnumType(SortOrder, { name: 'SortOrder' });

@InputType()
export class PropertySortInput {
  @Field(() => SortField, { nullable: true, defaultValue: SortField.createdAt })
  @IsOptional()
  @IsEnum(SortField)
  field: SortField;

  @Field(() => SortOrder, { nullable: true, defaultValue: SortOrder.DESC })
  @IsOptional()
  @IsEnum(SortOrder)
  order: SortOrder;
}
