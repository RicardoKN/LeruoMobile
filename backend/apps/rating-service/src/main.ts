import { NestFactory } from '@nestjs/core';
import { RatingServiceModule } from './rating-service.module';

async function bootstrap() {
  const app = await NestFactory.create(RatingServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
