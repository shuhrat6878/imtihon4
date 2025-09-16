import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookHistory } from 'src/core/entity/book-history.entity';
import { CreateBookHistoryDto } from './dto/create-book-history.dto';
import { UpdateBookHistoryDto } from './dto/update-book-history.dto';

@Injectable()
export class BookHistoryService {
  constructor(
    @InjectRepository(BookHistory)
    private readonly bookHistoryRepository: Repository<BookHistory>,
  ) {}

  async create(createBookHistoryDto: CreateBookHistoryDto): Promise<BookHistory> {
    const bookHistory = this.bookHistoryRepository.create(createBookHistoryDto);
    return await this.bookHistoryRepository.save(bookHistory);
  }

  async findAll(): Promise<BookHistory[]> {
    return await this.bookHistoryRepository.find({
      relations: ['userId', 'bookId'], // foreign keylarni ham olish uchun
    });
  }

  async findOne(id: number): Promise<BookHistory> {
    const bookHistory = await this.bookHistoryRepository.findOne({
      where: { },
      relations: ['userId', 'bookId'],
    });

    if (!bookHistory) {
      throw new NotFoundException(`BookHistory with ID ${id} not found`);
    }

    return bookHistory;
  }

  async update(id: number, updateBookHistoryDto: UpdateBookHistoryDto): Promise<BookHistory> {
    const bookHistory = await this.findOne(id);

    Object.assign(bookHistory, updateBookHistoryDto);

    return await this.bookHistoryRepository.save(bookHistory);
  }

  async remove(id: number): Promise<{ message: string }> {
    const bookHistory = await this.findOne(id);

    await this.bookHistoryRepository.remove(bookHistory);

    return { message: `BookHistory with ID ${id} has been removed` };
  }
}
