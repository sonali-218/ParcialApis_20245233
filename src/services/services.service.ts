import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,

    private usersService: UsersService,
  ) {}

  async create(createServiceDto: CreateServiceDto, providerId: number) {
    const provider = await this.usersService.findById(providerId);

    if (!provider) {
      throw new NotFoundException(`Usuario con id ${providerId} no encontrado`);
    }

    const service = this.servicesRepository.create({
      ...createServiceDto,
      provider,
    });

    return this.servicesRepository.save(service);
  }
}