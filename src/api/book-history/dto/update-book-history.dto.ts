import { PartialType } from '@nestjs/mapped-types';
import { CreateBookHistoryDto } from './create-book-history.dto';

export class UpdateBookHistoryDto extends PartialType(CreateBookHistoryDto) {}
