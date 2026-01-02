import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
} from '@nestjs/common';
import {
    ApiConflictResponse,
    ApiCreatedResponse,
    ApiNoContentResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new user' })
    @ApiCreatedResponse({ description: 'User created successfully', type: UserResponseDto })
    @ApiConflictResponse({ description: 'Email already in use' })
    async create(@Body() dto: CreateUserDto): Promise<UserResponseDto> {
        return this.usersService.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all users' })
    @ApiOkResponse({ description: 'List of users', type: [UserResponseDto] })
    async findAll(): Promise<UserResponseDto[]> {
        return this.usersService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get user by ID' })
    @ApiOkResponse({ description: 'User found', type: UserResponseDto })
    @ApiNotFoundResponse({ description: 'User not found' })
    async findOne(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string,): Promise<UserResponseDto> {
        return this.usersService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update user by ID' })
    @ApiOkResponse({ description: 'User updated successfully', type: UserResponseDto })
    @ApiNotFoundResponse({ description: 'User not found' })
    @ApiConflictResponse({ description: 'Email already in use' })
    async update(
        @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
        @Body() dto: UpdateUserDto,
    ): Promise<UserResponseDto> {
        return this.usersService.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete user by ID' })
    @ApiNoContentResponse({ description: 'User deleted successfully' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async remove(
        @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    ): Promise<void> {
        await this.usersService.remove(id);
    }
}
