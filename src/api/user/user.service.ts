import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/core/entity/user.entity';
import * as userRepasitory from 'src/core/repository/userRepasitory';
import { CryptoService } from 'src/infrastructure/crypt/Crypto';
import { TokenService } from 'src/infrastructure/token/Token';
import { BaseService } from 'src/infrastructure/base/base.service';
import { Roles } from 'src/common/enum';
import { config } from 'src/config';
import { successRes } from 'src/infrastructure/response/success';
import { IToken } from 'src/infrastructure/token/interface';
import { Response } from 'express';

@Injectable()
export class UserService extends BaseService<CreateUserDto, UpdateUserDto, User> {
  constructor(
    @InjectRepository(User)
    private readonly userrRepo: userRepasitory.UserRepository,
    private readonly crypto: CryptoService,
    private readonly tokenService: TokenService,
  ) {
    super(userrRepo);
  }

  async onModuleInit(): Promise<void> {
    try {
      const existsSuperadmin = await this.userrRepo.findOne({
        where: { role: Roles.ADMIN },
      });
      const hashedPassword = await this.crypto.encrypt(config.ADMIN_PASSWORD);
      if (!existsSuperadmin) {
        const admin = this.userrRepo.create({
          fullName: config.ADMIN_USERNAME,
          password: hashedPassword,
          email: config.ADMIN_EMAIL,
          role: Roles.ADMIN,
        });
        await this.userrRepo.save(admin);
        console.log('Admin created successfully');
      }
    } catch (error) {
      console.error('Admin yaratishda xatolik:', error);
      throw new InternalServerErrorException('Error on creating admin');
    }
  }

  async create(createUserDto: CreateUserDto) {
    const exists = await this.userrRepo.findOne({
      where: { fullName: createUserDto.fullName },
    });
    if (exists) {
      throw new ConflictException('Username already exists');
    }
    const hashedPassword = await this.crypto.encrypt(createUserDto.password);
    const newUser = this.userrRepo.create({
      ...createUserDto,
      password: hashedPassword,
      role: Roles.ADMIN
    });
    await this.userrRepo.save(newUser);
    return successRes(newUser);
  }

  async signIn(signInDto: CreateUserDto, res: Response) {
    const { fullName, password } = signInDto;
    const admin = await this.userrRepo.findOne({ where: { fullName } });
    const isMatchPassword = await this.crypto.decrypt(
      password,
      admin?.password || '',
    );
    if (!admin || !isMatchPassword) {
      throw new BadRequestException('Username or password incorrect');
    }
    const payload: IToken = {
      id: admin.id,
      role: admin.role,
    };
    const accessToken = await this.tokenService.accessToken(payload);
    const refreshToken = await this.tokenService.refreshToken(payload);

    await this.tokenService.writeCookie(res, 'adminToken', refreshToken, 15);

    return successRes({ token: accessToken });
  }

  async updateAdmin(id: string, updateAdminDto: UpdateUserDto, user: IToken) {
    const { fullName, password } = updateAdminDto;
    const admin = await this.userrRepo.findOne({ where: { id } });
    if (!admin) {
      throw new NotFoundException('Admin not found');
    }

    if (fullName) {
      const existsUsername = await this.userrRepo.findOne({
        where: { fullName },
      });
      if (existsUsername && existsUsername.id !== id) {
        throw new ConflictException('Username already exists');
      }
    }

    let hashedPassword = admin.password;
    if (user.role === Roles.ADMIN && password) {
      hashedPassword = await this.crypto.encrypt(password);
    }

    await this.userrRepo.update({ id }, { fullName, password: hashedPassword });
    return this.findOneById(id);
  }

  async remove(id: string) {
    const exists = await this.userrRepo.findOne({ where: { id } });
    if (!exists) {
      throw new NotFoundException('User not found');
    }
    await this.userrRepo.delete(id);
    return successRes({ message: 'User deleted successfully' });
  }
}
