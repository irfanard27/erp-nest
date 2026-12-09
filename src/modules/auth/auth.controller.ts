import { Body, Controller, Get, Post } from '@nestjs/common';
import { LoginResponse, type LoginRequest } from './auth.dto.js';

@Controller('auth')
export class AuthController {
  @Post('/login')
  login(@Body() params: LoginRequest) {
    const data: LoginResponse = {
      data: params,
      message: 'Success',
    };

    return data;
  }
}
