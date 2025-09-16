import { 
  Controller, Get, Post, Body, Patch, Param, Delete 
} from '@nestjs/common';
import { LibrarianService } from './librarian.service';
import { CreateLibrarianDto } from './dto/create-librarian.dto';
import { UpdateLibrarianDto } from './dto/update-librarian.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Librarian Api')
@Controller('librarian')
export class LibrarianController {
  constructor(private readonly librarianService: LibrarianService) {}

  @Post()
  create(@Body() createLibrarianDto: CreateLibrarianDto) {
    return this.librarianService.createAdmin(createLibrarianDto);
  }

  @Get()
  findAll() {
    return this.librarianService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.librarianService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string, 
    @Body() updateLibrarianDto: UpdateLibrarianDto
  ) {
    return this.librarianService.update(+id, updateLibrarianDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.librarianService.remove(+id);
  }
}
