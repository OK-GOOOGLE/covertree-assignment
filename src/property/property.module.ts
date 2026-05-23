import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { WeatherstackModule } from '../weatherstack/weatherstack.module';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

@Module({
  imports: [PrismaModule, WeatherstackModule],
  providers: [PropertyResolver, PropertyService],
})
export class PropertyModule {}
