import { Request, Response } from 'express';
import { AppError } from '@maxkee/utils';
import * as productService from '../services/product.service';

export async function getAll(_req: Request, res: Response): Promise<void> {
  const products = await productService.findAll();
  res.json({ success: true, data: products });
}

export async function getById(req: Request, res: Response): Promise<void> {
  const product = await productService.findById(String(req.params.id));
  if (!product) {
    throw new AppError(404, 'Product not found');
  }
  res.json({ success: true, data: product });
}

export async function create(req: Request, res: Response): Promise<void> {
  const { name, description, price, stock } = req.body;
  if (!name || price === undefined || stock === undefined) {
    throw new AppError(400, 'name, price, and stock are required');
  }
  const product = await productService.create({ name, description: description || '', price, stock });
  res.status(201).json({ success: true, data: product });
}
