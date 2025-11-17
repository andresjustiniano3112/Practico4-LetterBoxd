import { IsNotEmpty, IsNumber, IsString, MinLength } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  title: string;

  @IsNumber()
  year: number;

  @IsString()
  @IsNotEmpty()
  imageUrl: string;
}
