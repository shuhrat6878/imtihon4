import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { UpdateBorrowDto } from './dto/update-borrow.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Borrow } from 'src/core/entity/borrow.entity';

@ApiTags('Borrow API')
@Controller('borrow')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Post()
  @ApiResponse({ status: 201, description: 'Borrow created successfully', type: Borrow })
  create(@Body() createBorrowDto: CreateBorrowDto) {
    return this.borrowService.create(createBorrowDto);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'List of all borrows', type: [Borrow] })
  findAll() {
    return this.borrowService.findAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Borrow found', type: Borrow })
  @ApiResponse({ status: 404, description: 'Borrow not found' })
  findOne(@Param('id') id: string) {
    return this.borrowService.findOne(+id);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'Borrow updated successfully', type: Borrow })
  update(@Param('id') id: string, @Body() updateBorrowDto: UpdateBorrowDto) {
    return this.borrowService.update(+id, updateBorrowDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Borrow deleted successfully' })
  remove(@Param('id') id: string) {
    return this.borrowService.remove(+id);
  }
}
