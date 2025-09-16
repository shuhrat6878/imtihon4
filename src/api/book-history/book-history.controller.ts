import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BookHistoryService } from './book-history.service';
import { CreateBookHistoryDto } from './dto/create-book-history.dto';
import { UpdateBookHistoryDto } from './dto/update-book-history.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BookHistory } from 'src/core/entity/book-history.entity';

@ApiTags('BookHistory API')
@Controller('book-history')
export class BookHistoryController {
  constructor(private readonly bookHistoryService: BookHistoryService) {}

  @Post()
  @ApiOperation({ summary: 'Create Book History record' })
  @ApiResponse({ status: 201, description: 'BookHistory created successfully', type: BookHistory })
  create(@Body() createBookHistoryDto: CreateBookHistoryDto) {
    return this.bookHistoryService.create(createBookHistoryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all BookHistory records' })
  @ApiResponse({ status: 200, description: 'List of all BookHistory', type: [BookHistory] })
  findAll() {
    return this.bookHistoryService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one BookHistory by ID' })
  @ApiResponse({ status: 200, description: 'BookHistory found', type: BookHistory })
  @ApiResponse({ status: 404, description: 'BookHistory not found' })
  findOne(@Param('id') id: string) {
    return this.bookHistoryService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update BookHistory by ID' })
  @ApiResponse({ status: 200, description: 'BookHistory updated', type: BookHistory })
  update(@Param('id') id: string, @Body() updateBookHistoryDto: UpdateBookHistoryDto) {
    return this.bookHistoryService.update(+id, updateBookHistoryDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete BookHistory by ID' })
  @ApiResponse({ status: 200, description: 'BookHistory deleted' })
  remove(@Param('id') id: string) {
    return this.bookHistoryService.remove(+id);
  }
}
