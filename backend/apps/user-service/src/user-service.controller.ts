import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterDto, LoginDto, SubmitKycDto } from 'lib/shared-dto';
import { UserServiceService } from './user-service.service';

@Controller()
export class UserServiceController {
  constructor(private readonly userServiceService: UserServiceService) {}

  @MessagePattern({ cmd: 'register' })
  register(@Payload() registerDto: RegisterDto) {
    return this.userServiceService.register(registerDto);
  }

  @MessagePattern({ cmd: 'login' })
  login(@Payload() loginDto: LoginDto) {
    return this.userServiceService.login(loginDto);
  }

  @MessagePattern({ cmd: 'submit_kyc' })
  submitKyc(@Payload() submitKycDto: SubmitKycDto) {
    return this.userServiceService.submitKyc(submitKycDto);
  }
}

