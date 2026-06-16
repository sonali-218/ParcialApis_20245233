import { Body, Controller, Post, Req, UseGuards,
} from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
  constructor(
    private servicesService: ServicesService,
  ) {}

  @ApiBearerAuth()
    @ApiOperation({
    summary: 'Publicar un nuevo servicio freelance',
    })
  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() createServiceDto: CreateServiceDto,

    @Req() req,
  ) {
    return this.servicesService.create(
      createServiceDto,
      req.user.userId,
    );
  }
}