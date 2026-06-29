export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  price: number; // price at time of order
  total: number; // quantity * price
}

export interface Order {
  id: number;
  userId: number; // consumer who placed the order
  status: string; // 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'
  totalAmount: number;
  shippingAddress: string;
  trackingNumber?: string;
  orderItems: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

// Type for creating an order
export interface CreateOrderDTO {
  userId: number;
  status: string;
  totalAmount: number;
  shippingAddress: string;
  trackingNumber?: string;
  orderItems: {
    productId: number;
    quantity: number;
    price: number;
  }[];
}

// Type for updating an order
export interface UpdateOrderDTO {
  status?: string;
  totalAmount?: number;
  shippingAddress?: string;
  trackingNumber?: string;
}
