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
  @IsString({ each: true }) // Ensures every item in the array is a string
  @IsNotEmpty()
  readonly artist!: string[];

  @IsNotEmpty()
  @IsDateString()
  readonly releaseDate!: string; // Keep as string for simple validation

  @IsNotEmpty()
  @IsNumber() // Changed from MilitaryTime to match your JSON "240"
  readonly duration!: number;
}
