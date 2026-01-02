import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateUserDto {
    @ApiPropertyOptional({ example: 'Juan', maxLength: 150 })
    @IsString()
    @IsOptional()
    @MaxLength(150)
    firstName?: string;

    @ApiPropertyOptional({ example: 'Pérez', maxLength: 150 })
    @IsString()
    @IsOptional()
    @MaxLength(150)
    lastName?: string;

    @ApiPropertyOptional({ example: 'juan.perez@example.com', maxLength: 180 })
    @IsEmail()
    @IsOptional()
    @MaxLength(180)
    email?: string;

    @ApiPropertyOptional({ example: 'NewSecurePass123', minLength: 8, maxLength: 64 })
    @IsString()
    @IsOptional()
    @MinLength(8)
    @MaxLength(64)
    password?: string;
}
