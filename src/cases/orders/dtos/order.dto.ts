import type { ProductDTO } from "@/cases/products/dtos/product.dto";
import type { SpotDTO } from "@/cases/spots/dtos/spot.dto";

export type OrderStatus = 'NEW' | 'PREPARING' | 'READY' | 'DELIVERED';

export interface OrderItemDTO {
  id: string;
  product: ProductDTO;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface OrderDTO {
  id: string;
  createdAt: string;
  total: number;
  status: OrderStatus;
  items: OrderItemDTO[];
  guestCheck: {
    id: string;
    status: 'OPENED' | 'CLOSED';
    spot: SpotDTO;
  };
}
