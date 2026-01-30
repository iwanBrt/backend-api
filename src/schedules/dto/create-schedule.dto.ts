import { IsString, IsOptional, IsBoolean, IsDateString, IsArray, IsObject } from 'class-validator';

export class CreateScheduleDto {
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    icon?: string;

    @IsOptional()
    @IsString()
    coverImage?: string;

    @IsOptional()
    @IsArray()
    @IsObject({ each: true })
    blocks?: any[]; // JSON array of blocks

    @IsOptional()
    @IsBoolean()
    isPinned?: boolean;

    @IsOptional()
    @IsString()
    category?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];

    @IsOptional()
    @IsDateString()
    reminderAt?: string;

    @IsString()
    userId: string; // Will be extracted from JWT token later
}
