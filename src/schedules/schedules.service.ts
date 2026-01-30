import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';

@Injectable()
export class SchedulesService {
  constructor(private prisma: PrismaService) { }

  /**
   * Create a new schedule
   */
  async create(createScheduleDto: CreateScheduleDto) {
    const { blocks, reminderAt, ...rest } = createScheduleDto;

    return this.prisma.schedule.create({
      data: {
        ...rest,
        blocks: blocks || [], // Default to empty array if not provided
        reminderAt: reminderAt ? new Date(reminderAt) : null,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  /**
   * Find all schedules for a specific user
   * IMPORTANT: Filter by userId to ensure users only see their own schedules
   */
  async findAll(userId: string) {
    return this.prisma.schedule.findMany({
      where: {
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
      orderBy: [
        { isPinned: 'desc' }, // Pinned schedules first
        { updatedAt: 'desc' }, // Then by most recently updated
      ],
    });
  }

  /**
   * Find one schedule by ID
   * IMPORTANT: Verify ownership by userId
   */
  async findOne(id: string, userId: string) {
    const schedule = await this.prisma.schedule.findFirst({
      where: {
        id,
        userId, // Ensure user owns this schedule
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    if (!schedule) {
      throw new NotFoundException(`Schedule with ID ${id} not found`);
    }

    return schedule;
  }

  /**
   * Update a schedule
   * IMPORTANT: Verify ownership by userId
   */
  async update(id: string, userId: string, updateScheduleDto: UpdateScheduleDto) {
    // First, verify the schedule exists and belongs to the user
    await this.findOne(id, userId);

    const { blocks, reminderAt, ...rest } = updateScheduleDto;

    return this.prisma.schedule.update({
      where: { id },
      data: {
        ...rest,
        ...(blocks !== undefined && { blocks }),
        ...(reminderAt !== undefined && { reminderAt: reminderAt ? new Date(reminderAt) : null }),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  /**
   * Remove a schedule
   * IMPORTANT: Verify ownership by userId
   */
  async remove(id: string, userId: string) {
    // First, verify the schedule exists and belongs to the user
    await this.findOne(id, userId);

    await this.prisma.schedule.delete({
      where: { id },
    });

    return { message: `Schedule with ID ${id} has been deleted successfully` };
  }

  /**
   * Toggle pin status
   */
  async togglePin(id: string, userId: string) {
    const schedule = await this.findOne(id, userId);

    return this.prisma.schedule.update({
      where: { id },
      data: {
        isPinned: !schedule.isPinned,
      },
    });
  }
}
