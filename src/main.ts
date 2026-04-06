/**
 * Copyright 2026 Yash Verma
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 */

import { NestFactory } from '@nestjs/core';
import {
    FastifyAdapter,
    NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { Logger, LoggerErrorInterceptor } from 'nestjs-pino';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Env } from './common/config/env.schema';

async function bootstrap() {
    // 1. Create the app with Fastify
    const app = await NestFactory.create<NestFastifyApplication>(
        AppModule,
        new FastifyAdapter(),
        { bufferLogs: true }, // Buffers logs until Pino is ready
    );

    // 2. Use Pino for all application logging
    const logger = app.get(Logger);
    app.useLogger(logger);
    app.useGlobalInterceptors(new LoggerErrorInterceptor());

    // 2.5. Global pipes for validation can be added here if needed (e.g., class-validator or custom pipes)
    app.useGlobalPipes(/* new ValidationPipe() or custom pipes */);

    // 3. Get validated config
    const configService = app.get(ConfigService<Env>);
    const port = configService.get('PORT', { infer: true }) || 3000;

    // 4. Global Security & Optimization
    app.enableCors(); // Standard for APIs

    // 5. Start the engine
    await app.listen(port, '0.0.0.0');

    logger.log(`🚀 Application is running on: http://localhost:${port}`);
    logger.log(`🛠️ Environment: ${configService.get('NODE_ENV')}`);
}

bootstrap();
