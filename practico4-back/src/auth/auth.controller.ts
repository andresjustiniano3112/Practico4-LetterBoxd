import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserRegisterDto } from './dto/user-register.dto';
import { UserLoginDto } from './dto/user-login.dto';
import { UserRegisterResponseDto } from './dto/user-register-response.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() body: UserRegisterDto): Promise<UserRegisterResponseDto> {
    return this.authService.register(body);
  }

  @Post('login')
  login(@Body() body: UserLoginDto): Promise<any> {
    return this.authService.login(body);
  }
}
