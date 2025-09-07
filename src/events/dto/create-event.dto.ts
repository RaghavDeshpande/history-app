import { IsArray, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @Type(() => Number)
  @IsInt()
  year: number;

  @IsString()
  @IsNotEmpty()
  placeId: string;

  @IsOptional()
  @IsString()
  summary?: string;

  @IsArray()
  @Type(() => SourceDto)
  sources: SourceDto[];

  @IsEnum(['low', 'medium', 'high'])
  confidence: 'low' | 'medium' | 'high';
}

export class SourceDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsNotEmpty()
  label: string;
}


