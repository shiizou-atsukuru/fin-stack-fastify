import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './common/config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,      // Makes it available in all other modules
      validate: validateEnv, // The Fail-Fast trigger
      cache: true, 
    }),
  ],
})
export class AppModule {}
