import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
  ) {}

  @ApiOperation({
        summary: 'Iniciar sesión y obtener JWT',
    })
  @Post('login')
  login(
    @Body() loginDto: LoginDto,
  ) {
    return this.authService.login(
      loginDto.email,
      loginDto.password,
    );
  }

  @ApiBearerAuth()
    @ApiOperation({
        summary: 'Obtener información del usuario autenticado',
    })
    @UseGuards(JwtAuthGuard)
  @Get('profile')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    getProfile(@Req() req) {
        return req.user;
    }
}
