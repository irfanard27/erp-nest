import { Module } from '@nestjs/common';
import { HomeModule } from './modules/home/home.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

@Module({
  imports: [HomeModule, AuthModule],
})
export class AppModule {}
