import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Property {
  @Field(() => ID)
  id: string;

  @Field({description: 'street the property is located at'})
  street: string;

  @Field()
  city: string;

  @Field()
  state: string;

  @Field()
  zipCode: string;

  @Field()
  lat: number;

  @Field()
  long: number;

  @Field()
  createdAt: Date;
}
