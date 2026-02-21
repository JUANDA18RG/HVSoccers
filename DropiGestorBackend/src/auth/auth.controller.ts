import { Controller, Post, Body, Get, Put, Headers, HttpCode, HttpStatus, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, UpdateUserSettingsDto } from './dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  async getProfile(@Headers('authorization') auth?: string) {
    const userId = this.getUserIdFromToken(auth);
    return this.authService.getUserSettings(userId);
  }

  @Put('settings')
  async updateSettings(
    @Headers('authorization') auth: string,
    @Body() updateDto: UpdateUserSettingsDto,
  ) {
    const userId = this.getUserIdFromToken(auth);
    return this.authService.updateUserSettings(userId, updateDto);
  }

  private getUserIdFromToken(authHeader?: string): string {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token requerido');
    }

    const token = authHeader.substring(7);
    try {
      const decoded = this.jwtService.verify(token);
      return decoded.sub;
    } catch {
      throw new UnauthorizedException('Token inválido');
    }
  }
}
