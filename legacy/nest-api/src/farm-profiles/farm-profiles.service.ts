import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FarmProfile } from './farm-profile.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class FarmProfilesService {
  constructor(
    @InjectRepository(FarmProfile)
    private farmProfilesRepository: Repository<FarmProfile>,
    private usersService: UsersService,
  ) {}

  async create(createDto: any): Promise<FarmProfile> {
    const { farmerId, ...farmProfileData } = createDto;
    const farmer = await this.usersService.findById(farmerId);
    if (!farmer) {
      throw new Error(`Farmer not found: ${farmerId}`);
    }
    
    const farmProfile = this.farmProfilesRepository.create({
      ...farmProfileData,
      farmer,
    });
    
    return this.farmProfilesRepository.save(farmProfile);
  }

  async findAll(): Promise<FarmProfile[]> {
    return this.farmProfilesRepository.find({ relations: ['farmer'] });
  }

  async findById(id: number): Promise<FarmProfile | undefined> {
    return this.farmProfilesRepository.findOne({
      where: { id },
      relations: ['farmer'],
    });
  }

  async findByFarmer(farmerId: number): Promise<FarmProfile | undefined> {
    return this.farmProfilesRepository.findOne({
      where: { farmer: { id: farmerId } },
      relations: ['farmer'],
    });
  }

  async update(id: number, updateDto: any): Promise<FarmProfile> {
    await this.farmProfilesRepository.update(id, updateDto);
    return this.findById(id);
  }

  async remove(id: number): Promise<void> {
    await this.farmProfilesRepository.delete(id);
  }

  async verify(id: number): Promise<FarmProfile> {
    await this.farmProfilesRepository.update(id, { verificationStatus: 'verified' });
    return this.findById(id);
  }

  async updateRating(id: number, rating: number): Promise<FarmProfile> {
    const farmProfile = await this.findById(id);
    if (!farmProfile) {
      throw new Error(`Farm profile not found: ${id}`);
    }
    
    const newRating =
      (farmProfile.averageRating * farmProfile.reviewCount + rating) /
      (farmProfile.reviewCount + 1);
    
    await this.farmProfilesRepository.update(id, {
      averageRating: newRating,
      reviewCount: farmProfile.reviewCount + 1,
    });
    
    return this.findById(id);
  }
}
