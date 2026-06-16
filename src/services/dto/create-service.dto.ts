import {
  IsNumber,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
    @ApiProperty({
    example: 'Diseño de logo profesional',
    })
  @IsString()
  @MinLength(3)
  title: string;

  @ApiProperty({
    example: 'Diseño',
    })
  @IsString()
  category: string;

  @ApiProperty({
    example: 'Incluye tres propuestas y revisiones.',
    })
  @IsString()
  @MinLength(10)
  description: string;

  @ApiProperty({
    example: 50,
    })
  @IsNumber()
  @IsPositive()
  price: number;
}