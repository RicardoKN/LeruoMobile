import { Module } from '@nestjs/common';
import { RatingServiceController } from './rating-service.controller';
import { RatingServiceService } from './rating-service.service';

@Module({
  imports: [],
  controllers: [RatingServiceController],
  providers: [RatingServiceService],
})
export class RatingServiceModule {}
