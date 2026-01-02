import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserResponseDto {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
    @Expose()
    id: string;

    @ApiProperty({ example: 'Juan' })
    @Expose()
    firstName: string;

    @ApiProperty({ example: 'Pérez' })
    @Expose()
    lastName: string;

    @ApiProperty({ example: 'juan.perez@example.com' })
    @Expose()
    email: string;

    @ApiProperty({ example: '2026-01-02T10:30:00.000Z' })
    @Expose()
    createdAt: Date;

    @ApiProperty({ example: '2026-01-02T10:30:00.000Z' })
    @Expose()
    updatedAt: Date;
}
