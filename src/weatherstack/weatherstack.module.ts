import { Module } from '@nestjs/common';

import { WeatherstackService } from './weatherstack.service';

@Module({
  providers: [WeatherstackService],
  exports: [WeatherstackService],
})
export class WeatherstackModule {}
