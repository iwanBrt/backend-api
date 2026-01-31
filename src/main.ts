import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { setupApp } from './setup';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Setup application (cors, pipes, prefix)
  setupApp(app);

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
