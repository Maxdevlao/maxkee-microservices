import { Product, CreateProductDto } from '@maxkee/types';
import { generateId } from '@maxkee/utils';

const products: Map<string, Product> = new Map();

export async function findAll(): Promise<Product[]> {
  return Array.from(products.values());
}

export async function findById(id: string): Promise<Product | null> {
  return products.get(id) || null;
}

export async function create(dto: CreateProductDto): Promise<Product> {
  const now = new Date();
  const product: Product = {
    id: generateId(),
    name: dto.name,
    description: dto.description,
    price: dto.price,
    stock: dto.stock,
    createdAt: now,
    updatedAt: now,
  };
  products.set(product.id, product);
  return product;
}
