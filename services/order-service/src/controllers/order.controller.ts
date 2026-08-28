import { Request, Response } from 'express';
import { AppError } from '@maxkee/utils';
import * as orderService from '../services/order.service';

export async function getAll(_req: Request, res: Response): Promise<void> {
  const orders = await orderService.findAll();
  res.json({ success: true, data: orders });
}

export async function getById(req: Request, res: Response): Promise<void> {
  const order = await orderService.findById(String(req.params.id));
  if (!order) {
    throw new AppError(404, 'Order not found');
  }
  res.json({ success: true, data: order });
}

export async function create(req: Request, res: Response): Promise<void> {
  const { userId, items } = req.body;
  if (!userId || !items?.length) {
    throw new AppError(400, 'userId and items are required');
  }
  const order = await orderService.create({ userId, items });
  res.status(201).json({ success: true, data: order });
}
