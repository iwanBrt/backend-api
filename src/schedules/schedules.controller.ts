import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';
import { SupabaseAuthGuard } from '../auth/supabase-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@Controller('schedules')
@UseGuards(SupabaseAuthGuard) // Protect all routes with Supabase Auth
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createScheduleDto: CreateScheduleDto, @CurrentUser() user: any) {
    // Override userId from token (security measure)
    createScheduleDto.userId = user.id;
    return this.schedulesService.create(createScheduleDto);
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.schedulesService.findAll(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.schedulesService.findOne(id, user.id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateScheduleDto: UpdateScheduleDto,
    @CurrentUser() user: any,
  ) {
    return this.schedulesService.update(id, user.id, updateScheduleDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.schedulesService.remove(id, user.id);
  }

  @Patch(':id/toggle-pin')
  togglePin(@Param('id') id: string, @CurrentUser() user: any) {
    return this.schedulesService.togglePin(id, user.id);
  }
}
