import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { FarmProfilesService } from './farm-profiles.service';
import { FarmProfile } from './farm-profile.entity';

@Controller('farm-profiles')
export class FarmProfilesController {
  constructor(private farmProfilesService: FarmProfilesService) {}

  @Get()
  findAll(): Promise<FarmProfile[]> {
    return this.farmProfilesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<FarmProfile> {
    return this.farmProfilesService.findById(+id);
  }

  @Post()
  create(@Body() createFarmProfileDto: any): Promise<FarmProfile> {
    return this.farmProfilesService.create(createFarmProfileDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateFarmProfileDto: any): Promise<FarmProfile> {
    return this.farmProfilesService.update(+id, updateFarmProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.farmProfilesService.remove(+id);
  }

  @Get('farmer/:farmerId')
  findByFarmer(@Param('farmerId') farmerId: string): Promise<FarmProfile> {
    return this.farmProfilesService.findByFarmer(+farmerId);
  }

  @Put(':id/verify')
  verify(@Param('id') id: string): Promise<FarmProfile> {
    return this.farmProfilesService.verify(+id);
  }

  @Put(':id/rating')
  updateRating(
    @Param('id') id: string,
    @Body() ratingDto: { rating: number },
  ): Promise<FarmProfile> {
    return this.farmProfilesService.updateRating(+id, ratingDto.rating);
  }
}
