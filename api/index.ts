import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { setupApp } from '../src/setup';

let appInstance: any;

export default async function handler(req, res) {
    if (!appInstance) {
        const app = await NestFactory.create(AppModule);
        setupApp(app);
        await app.init();
        appInstance = app.getHttpAdapter().getInstance();
    }
    return appInstance(req, res);
}
