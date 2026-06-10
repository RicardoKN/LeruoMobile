import { Injectable, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto, LoginDto, SubmitKycDto } from 'lib/shared-dto';
import { PrismaService } from './prisma.service';
import { UserRole } from './generated/prisma-client';

@Injectable()
export class UserServiceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, password, name, role, phoneNumber } = registerDto;

    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new RpcException(new ConflictException('Email already registered'));
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user
    const user = await this.prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        role: role as UserRole,
        phoneNumber,
      },
    });

    // Generate JWT token
    const token = this.jwtService.sign({ userId: user.id, email: user.email, role: user.role });

    return {
      message: 'Registration successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phoneNumber: user.phoneNumber,
        kycStatus: user.kycStatus,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new RpcException(new UnauthorizedException('Invalid credentials'));
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new RpcException(new UnauthorizedException('Invalid credentials'));
    }

    // Generate JWT token
    const token = this.jwtService.sign({ userId: user.id, email: user.email, role: user.role });

    return {
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phoneNumber: user.phoneNumber,
        kycStatus: user.kycStatus,
      },
    };
  }

  async submitKyc(submitKycDto: SubmitKycDto) {
    const { userId, kycDocUrl } = submitKycDto;

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new RpcException(new NotFoundException('User not found'));
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: {
        kycDocUrl,
        kycStatus: 'PENDING',
      },
    });

    return {
      message: 'KYC documents submitted successfully',
      kycStatus: updatedUser.kycStatus,
    };
  }
}

