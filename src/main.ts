import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS - Environment aware
  const corsOrigins = process.env.NODE_ENV === 'production'
    ? [
      // Add your production domains here
      // 'https://your-web-app.com',
      // Mobile apps don't need CORS
    ]
    : '*'; // Development: allow all

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });

  // Enable validation pipes globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      forbidNonWhitelisted: true, // Throw error if non-whitelisted properties are present
      transform: true, // Automatically transform payloads to DTO instances
    }),
  );

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  const baseUrl = process.env.NODE_ENV === 'production'
    ? `https://your-app-name.onrender.com`
    : `http://localhost:${port}`;

  console.log(`🚀 Backend API is running on: ${baseUrl}/api`);
  console.log(`📝 Schedules endpoint: ${baseUrl}/api/schedules`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
}

bootstrap();
