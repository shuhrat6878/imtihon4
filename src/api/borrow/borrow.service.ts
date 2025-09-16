import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Borrow } from 'src/core/entity/borrow.entity';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { UpdateBorrowDto } from './dto/update-borrow.dto';

@Injectable()
export class BorrowService {
  constructor(
    @InjectRepository(Borrow)
    private readonly borrowRepository: Repository<Borrow>,
  ) {}

  async create(createBorrowDto: CreateBorrowDto): Promise<Borrow> {
    const borrow = this.borrowRepository.create(createBorrowDto);
    return await this.borrowRepository.save(borrow);
  }

  async findAll(): Promise<Borrow[]> {
    return await this.borrowRepository.find({
      relations: ['userId', 'bookId'], // User va Book ma'lumotlari ham keladi
    });
  }

  async findOne(id: number): Promise<Borrow> {
    const borrow = await this.borrowRepository.findOne({
      where: {  },
      relations: ['userId', 'bookId'],
    });

    if (!borrow) {
      throw new NotFoundException(`Borrow with ID ${id} not found`);
    }

    return borrow;
  }

  async update(id: number, updateBorrowDto: UpdateBorrowDto): Promise<Borrow> {
    const borrow = await this.findOne(id);
    Object.assign(borrow, updateBorrowDto);
    return await this.borrowRepository.save(borrow);
  }

  async remove(id: number): Promise<{ message: string }> {
    const borrow = await this.findOne(id);
    await this.borrowRepository.remove(borrow);
    return { message: `Borrow with ID ${id} has been removed` };
  }
}
