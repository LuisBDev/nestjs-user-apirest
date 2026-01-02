import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'Juan', maxLength: 150 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    firstName: string;

    @ApiProperty({ example: 'Pérez', maxLength: 150 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    lastName: string;

    @ApiProperty({ example: 'juan.perez@example.com', maxLength: 180 })
    @IsEmail()
    @IsNotEmpty()
    @MaxLength(180)
    email: string;

    @ApiProperty({ example: 'SecurePass123', minLength: 8, maxLength: 64 })
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(64)
    password: string;
}
