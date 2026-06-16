import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from 'node_modules/@nestjs/swagger/dist/decorators/api-property.decorator';

export class LoginDto {
    @ApiProperty({
        example: 'Email con @ y .com',
        })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Password seguro',
    })
  @IsString()
  password: string;
}