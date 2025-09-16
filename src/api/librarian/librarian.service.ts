import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLibrarianDto } from './dto/create-librarian.dto';
import { UpdateLibrarianDto } from './dto/update-librarian.dto';
import { User } from 'src/core/entity/user.entity';
import { CryptoService } from 'src/infrastructure/crypt/Crypto';
import { TokenService } from 'src/infrastructure/token/Token';
import { successRes } from 'src/infrastructure/response/success';

@Injectable()
export class LibrarianService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly crypto: CryptoService,
    private readonly tokenService: TokenService,
  ) {}

  async createAdmin(createAdminDto: CreateLibrarianDto) {
    const { fullName, password, email, role } = createAdminDto;

    const existsUsername = await this.userRepo.findOne({ where: { fullName } });
    if (existsUsername) {
      throw new ConflictException('FullName already exists');
    }

    const existsEmail = await this.userRepo.findOne({ where: { email } });
    if (existsEmail) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await this.crypto.encrypt(password);
    const newAdmin = this.userRepo.create({
      fullName,
      password: hashedPassword,
      email,
      role,
    });

    await this.userRepo.save(newAdmin);
    return successRes(newAdmin, 201);
  }

  async findAll() {
    const librarians = await this.userRepo.find({ where: { role: 'LIBRARIAN' } });
    return successRes(librarians);
  }

  async findOne(id: number) {
    const librarian = await this.userRepo.findOne({ where: { id, role: 'LIBRARIAN' } });
    return successRes(librarian);
  }

  async update(id: number, updateLibrarianDto: UpdateLibrarianDto) {
    await this.userRepo.update(id, updateLibrarianDto);
    const updated = await this.userRepo.findOne({ where: { id } });
    return successRes(updated);
  }

  async remove(id: number) {
    await this.userRepo.delete(id);
    return successRes({ message: `Librarian with id ${id} removed` });
  }
}
