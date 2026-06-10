import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { RegisterDto, LoginDto, SubmitKycDto } from 'lib/shared-dto';

@Controller()
export class ApiGatewayController {
  constructor(
    @Inject('USER_SERVICE') private readonly userServiceClient: ClientProxy,
  ) {}

  @Post('auth/register')
  register(@Body() registerDto: RegisterDto) {
    return this.userServiceClient.send({ cmd: 'register' }, registerDto);
  }

  @Post('auth/login')
  login(@Body() loginDto: LoginDto) {
    return this.userServiceClient.send({ cmd: 'login' }, loginDto);
  }

  @Post('users/kyc')
  submitKyc(@Body() submitKycDto: SubmitKycDto) {
    return this.userServiceClient.send({ cmd: 'submit_kyc' }, submitKycDto);
  }
}

