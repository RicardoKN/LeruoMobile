import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UserServiceController } from './user-service.controller';
import { UserServiceService } from './user-service.service';
import { PrismaService } from './prisma.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'rent_a_ride_secret_key_12345',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [UserServiceController],
  providers: [UserServiceService, PrismaService],
})
export class UserServiceModule {}

