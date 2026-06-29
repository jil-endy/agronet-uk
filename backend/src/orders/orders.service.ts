import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order.entity';
import { UsersService } from '../users/users.service';
import { ProductsService } from '../products/products.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    private usersService: UsersService,
    private productsService: ProductsService,
  ) {}

  async create(createDto: any): Promise<Order> {
    const { userId, items, shippingAddress } = createDto;
    
    // Calculate total amount
    let totalAmount = 0;
    const orderItemsPromises = items.map(async (item: any) => {
      const product = await this.productsService.findById(item.productId);
      if (!product) {
        throw new Error(`Product not found: ${item.productId}`);
      }
      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;
      return this.orderItemsRepository.create({
        product: product as Product,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal,
      });
    });
    
    const orderItems = await Promise.all(orderItemsPromises);
    
    const order = this.ordersRepository.create({
      user: { id: userId } as User,
      status: 'pending',
      totalAmount,
      shippingAddress: JSON.stringify(shippingAddress),
      orderItems,
    });
    
    return this.ordersRepository.save(order);
  }

  async findAll(): Promise<Order[]> {
    return this.ordersRepository.find({
      relations: ['user', 'orderItems', 'orderItems.product'],
    });
  }

  async findById(id: number): Promise<Order | undefined> {
    return this.ordersRepository.findOne({
      where: { id },
      relations: ['user', 'orderItems', 'orderItems.product'],
    });
  }

  async findByUser(userId: number): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { user: { id: userId } },
      relations: ['orderItems', 'orderItems.product'],
      order: { createdAt: 'DESC' },
    });
  }

  async updateStatus(id: number, status: string): Promise<Order> {
    await this.ordersRepository.update(id, { status });
    return this.findById(id);
  }

  async updateTracking(id: number, trackingNumber: string): Promise<Order> {
    await this.ordersRepository.update(id, { trackingNumber });
    return this.findById(id);
  }

  async remove(id: number): Promise<void> {
    await this.ordersRepository.delete(id);
  }
}
