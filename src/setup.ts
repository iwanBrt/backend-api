import { INestApplication, ValidationPipe } from '@nestjs/common';

export function setupApp(app: INestApplication) {
    // Enable CORS
    const corsOrigins = process.env.NODE_ENV === 'production'
        ? [
            // Add your production domains here in the future
            // 'https://your-web-app.com',
        ]
        : '*'; // Development: allow all

    app.enableCors({
        origin: corsOrigins.length > 0 ? corsOrigins : '*', // Fallback to '*' if empty list in prod for now, or keep logic
        credentials: true,
    });

    // If corsOrigins is empty array in prod, it effectively blocks everything. 
    // For Vercel deployment without a frontend domain ready, user might want to test via API tools.
    // We will keep the logic but comment that it might need adjustment.
    // Actually, let's make it more permissive for the initial Vercel deploy if ENV is not set.

    // Enable validation pipes globally
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    // Global prefix for all routes
    app.setGlobalPrefix('api');
}
