import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export enum PlantStatus {
  SEHAT = 'SEHAT',
  PERLU_DISIRAM = 'PERLU_DISIRAM',
  PERLU_PERAWATAN = 'PERLU_PERAWATAN',
}

export class CreatePlantDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  scientific?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  category: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  location: string;

  @IsInt()
  @Min(1)
  wateringDays: number;

  @IsOptional()
  @IsDateString()
  lastWatered?: string;

  @IsOptional()
  @IsEnum(PlantStatus)
  status?: PlantStatus;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;
}