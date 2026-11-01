import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(createDto: any): Promise<Product> {
    const product = this.productsRepository.create(createDto);
    return this.productsRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return this.productsRepository.find({ where: { isAvailable: true } });
  }

  async findById(id: number): Promise<Product | undefined> {
    return this.productsRepository.findOne({ where: { id } });
  }

  async findByFarmer(farmerId: number): Promise<Product[]> {
    return this.productsRepository.find({ 
      where: { farmer: { id: farmerId }, isAvailable: true } 
    });
  }

  async search(query: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    location?: string;
    keyword?: string;
  }): Promise<Product[]> {
    const queryBuilder = this.productsRepository.createQueryBuilder('product')
      .leftJoinAndSelect('product.farmer', 'farmer')
      .where('product.isAvailable = :isAvailable', { isAvailable: true });

    if (query.category) {
      queryBuilder.andWhere('product.category = :category', { category: query.category });
    }

    if (query.minPrice !== undefined) {
      queryBuilder.andWhere('product.price >= :minPrice', { minPrice: query.minPrice });
    }

    if (query.maxPrice !== undefined) {
      queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice: query.maxPrice });
    }

    if (query.location) {
      queryBuilder.andWhere('farmer.location LIKE :location', { location: `%${query.location}%` });
    }

    if (query.keyword) {
      queryBuilder.andWhere(
        '(product.name LIKE :keyword OR product.description LIKE :keyword)',
        { keyword: `%${query.keyword}%` },
      );
    }

    return queryBuilder.getMany();
  }

  async update(id: number, updateDto: any): Promise<Product> {
    await this.productsRepository.update(id, updateDto);
    return this.findById(id);
  }

  async remove(id: number): Promise<void> {
    await this.productsRepository.delete(id);
  }
}
