import { Controller, Get } from '@nestjs/common';
import { PublicService } from './public.service';
import { ApiOperation, ApiTags, } from '@nestjs/swagger';

@ApiTags('Public')
@Controller('public')
export class PublicController {
  constructor(
    private publicService: PublicService,
  ) {}

  @ApiOperation({
    summary: 'Obtener catálogo público de servicios',
    })
  @Get('services')
  findAllServices() {
    return this.publicService.findAllServices();
  }
}
