import { Order, CreateOrderDto, OrderItem } from '@maxkee/types';
import { generateId } from '@maxkee/utils';

const orders: Map<string, Order> = new Map();

export async function findAll(): Promise<Order[]> {
  return Array.from(orders.values());
}

export async function findById(id: string): Promise<Order | null> {
  return orders.get(id) || null;
}

export async function create(dto: CreateOrderDto): Promise<Order> {
  const now = new Date();
  const items: OrderItem[] = dto.items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    price: 0,
  }));
  const total = items.reduce((sum: number, item: OrderItem) => sum + item.price * item.quantity, 0);

  const order: Order = {
    id: generateId(),
    userId: dto.userId,
    items,
    total,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
  orders.set(order.id, order);
  return order;
}
