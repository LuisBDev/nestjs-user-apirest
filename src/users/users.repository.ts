import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersRepository {
    constructor(
        @InjectRepository(User)
        private readonly repository: Repository<User>,
    ) { }

    async findAll(): Promise<User[]> {
        return this.repository.find({ order: { createdAt: 'DESC' } });
    }

    async findById(id: string): Promise<User | null> {
        return this.repository.findOne({ where: { id } });
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.repository.findOne({ where: { email } });
    }

    create(payload: Partial<User>): User {
        return this.repository.create(payload);
    }

    async save(user: User): Promise<User> {
        return this.repository.save(user);
    }

    async remove(user: User): Promise<void> {
        await this.repository.remove(user);
    }
}
