import {
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsString,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class UpdateSongDto {
  @IsString()
  @IsOptional()
  readonly title!: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  readonly artists!: string[];

  @IsOptional()
  @IsDateString()
  readonly releaseDate!: string;

  @IsOptional()
  @IsNumber()
  readonly duration!: number; // Fixed type from String to number to match @IsNumber()

  @IsString()
  @IsOptional()
  readonly lyrics!: string;
}
