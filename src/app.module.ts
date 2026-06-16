import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { ServicesModule } from './services/services.module';
import { AuthModule } from './auth/auth.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'alisson',
      password: '',
      database: 'freelancehub',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsersModule,
    ServicesModule,
    AuthModule,
    PublicModule,
  ],
})
export class AppModule {}
