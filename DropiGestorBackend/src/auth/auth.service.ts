import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, UserStatus } from '../entities/user.entity';
import { LoginDto, RegisterDto, UpdateUserSettingsDto } from './dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, password, ...userData } = registerDto;

    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('El email ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      ...userData,
      status: UserStatus.ACTIVE,
    });

    const savedUser = await this.userRepository.save(user);
    const { password: _, ...userResponse } = savedUser;
    
    return {
      user: userResponse,
      token: this.jwtService.sign({ sub: savedUser.id, email: savedUser.email }),
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    await this.userRepository.update(user.id, { lastLoginAt: new Date() });

    const { password: _, ...userResponse } = user;
    return {
      user: userResponse,
      token: this.jwtService.sign({ sub: user.id, email: user.email }),
    };
  }

  async updateUserSettings(userId: string, updateDto: UpdateUserSettingsDto) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    Object.assign(user, updateDto);
    const updatedUser = await this.userRepository.save(user);

    const { password: _, refreshToken: __, ...userResponse } = updatedUser;
    return userResponse;
  }

  async getUserSettings(userId: string) {
    return this.userRepository.findOne({
      where: { id: userId },
      select: [
        'id', 'email', 'firstName', 'lastName', 'phone', 'department', 
        'position', 'avatar', 'dropiStoreName', 'dropiStoreUrl', 
        'dropiSettings', 'status', 'role', 'createdAt', 'updatedAt'
      ],
    });
  }
}
