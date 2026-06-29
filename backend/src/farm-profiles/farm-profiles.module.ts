import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FarmProfilesService } from './farm-profiles.service';
import { FarmProfilesController } from './farm-profiles.controller';
import { FarmProfile } from './farm-profile.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([FarmProfile]), UsersModule],
  providers: [FarmProfilesService],
  controllers: [FarmProfilesController],
  exports: [FarmProfilesService],
})
export class FarmProfilesModule {}
