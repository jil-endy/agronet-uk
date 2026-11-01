export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  quantity: number;
  unit: string;
  harvestDate?: Date;
  location: string;
  farmerId: number;
  isAvailable: boolean;
  imageUrl?: string;
  // Marketplace display fields
  farm: string;
  region: string;
  rating: number;
  reviewCount: number;
  organic: boolean;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProductDTO {
  name: string;
  description: string;
  price: number;
  category: string;
  quantity: number;
  unit: string;
  harvestDate?: Date;
  location: string;
  farmerId: number;
  isAvailable?: boolean;
  imageUrl?: string;
}

export interface UpdateProductDTO {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  quantity?: number;
  unit?: string;
  harvestDate?: Date;
  location?: string;
  isAvailable?: boolean;
  imageUrl?: string;
}
