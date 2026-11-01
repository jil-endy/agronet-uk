import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './order.entity';

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Get()
  findAll(): Promise<Order[]> {
    return this.ordersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Order> {
    return this.ordersService.findById(+id);
  }

  @Post()
  create(@Body() createOrderDto: any): Promise<Order> {
    return this.ordersService.create(createOrderDto);
  }

  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body() statusDto: { status: string }): Promise<Order> {
    return this.ordersService.updateStatus(+id, statusDto.status);
  }

  @Put(':id/tracking')
  updateTracking(@Param('id') id: string, @Body() trackingDto: { trackingNumber: string }): Promise<Order> {
    return this.ordersService.updateTracking(+id, trackingDto.trackingNumber);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.ordersService.remove(+id);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string): Promise<Order[]> {
    return this.ordersService.findByUser(+userId);
  }
}
