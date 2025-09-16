import { Module } from '@nestjs/common';
import { UserModule } from './api/user/user.module';
import { BookModule } from './api/book/book.module';
import { BorrowModule } from './api/borrow/borrow.module';
import { BookHistoryModule } from './api/book-history/book-history.module';
import { config } from './config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibrarianModule } from './api/librarian/librarian.module';
import { ReaderModule } from './api/reader/reader.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: config.DB_URL,
      synchronize: config.DB_SYNC,
      autoLoadEntities: true,
    }),
    JwtModule.register({
      global: true,
    }),

    
    UserModule, BookModule, BorrowModule, BookHistoryModule, LibrarianModule, ReaderModule],
})
export class AppModule {}
