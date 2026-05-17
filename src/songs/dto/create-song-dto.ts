import {
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsString,
  IsNumber,
} from 'class-validator';

export class CreateSongDto {
  @IsString()
  @IsNotEmpty()
  readonly title!: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  readonly artists!: string[];

  @IsNotEmpty()
  @IsDateString()
  readonly releaseDate!: string;

  @IsNotEmpty()
  @IsNumber()
  readonly duration!: number; // Fixed type from String to number to match @IsNumber()

  @IsString()
  @IsNotEmpty()
  readonly lyrics!: string;
}
