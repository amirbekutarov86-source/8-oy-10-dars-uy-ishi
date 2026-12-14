import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsString, Length, MaxLength, MinLength } from 'class-validator';

export class CreateAuthDto {
  @ApiProperty({ example: 'Ali Valiyev', minLength: 2, maxLength: 80 })
  @IsString()
  @Length(2, 80)
  name: string;

  @ApiProperty({ example: 'ali@mail.com' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail()
  email: string;

  @ApiProperty({ example: '123456', minLength: 6, maxLength: 72 })
  @IsString()
  @MinLength(6)
  @MaxLength(72) // bcrypt 72 baytdan keyingisini hisobga olmaydi
  password: string;
}
