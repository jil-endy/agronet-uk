import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  price: number;

  @Column()
  category: string; // e.g., 'vegetables', 'fruits', 'livestock', 'dairy'

  @Column()
  quantity: number;

  @Column()
  unit: string; // e.g., 'kg', 'lb', 'pieces'

  @Column({ nullable: true })
  harvestDate?: Date;

  @Column({ nullable: true })
  location: string; // Farm location

  @ManyToOne(() => User, (user) => user.products)
  farmer: User;

  @Column({ default: true })
  isAvailable: boolean;

  @Column({ nullable: true })
  imageUrl?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
