import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

@Module({
  imports: [PrismaModule],
  providers: [PropertyResolver, PropertyService],
})
export class PropertyModule {}
