import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from '../services/entities/service.entity';

@Injectable()
export class PublicService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async findAllServices() {
    const services =
      await this.servicesRepository.find({
        relations: { provider: true },
      });

    return services.map((service) => ({
      title: service.title,
      category: service.category,
      price: Number(service.price),
      provider: service.provider.name,
    }));
  }
}