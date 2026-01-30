import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { SchedulesModule } from './schedules/schedules.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, SchedulesModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule { }

