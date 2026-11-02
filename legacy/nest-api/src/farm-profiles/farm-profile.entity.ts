import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class FarmProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.farmProfile)
  farmer: User;

  @Column()
  description: string;

  @Column()
  location: string;

  @Column({ type: 'float' })
  size: number; // in hectares

  @Column('simple-array')
  specialization: string[]; // e.g., ['vegetables', 'fruits']

  @Column('simple-array', { nullable: true })
  certifications?: string[]; // e.g., ['organic', 'fair-trade']

  @Column()
  establishedYear: number;

  @Column()
  contactEmail: string;

  @Column()
  contactPhone: string;

  @Column({ nullable: true })
  website?: string;

  @Column('simple-array', { nullable: true })
  socialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  }[];

  @Column('simple-array', { nullable: true })
  images?: string[]; // URLs

  @Column({
    type: 'enum',
    enum: ['unverified', 'pending', 'verified'],
    default: 'unverified',
  })
  verificationStatus: string;

  @Column({ type: 'float', default: 0 })
  averageRating: number;

  @Column({ default: 0 })
  reviewCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
