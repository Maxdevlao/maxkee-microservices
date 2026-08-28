import { Request, Response } from 'express';
import { AppError } from '@maxkee/utils';
import * as notificationService from '../services/notification.service';

export async function getAll(_req: Request, res: Response): Promise<void> {
  const notifications = await notificationService.findAll();
  res.json({ success: true, data: notifications });
}

export async function getByUserId(req: Request, res: Response): Promise<void> {
  const notifications = await notificationService.findByUserId(String(req.params.userId));
  res.json({ success: true, data: notifications });
}

export async function create(req: Request, res: Response): Promise<void> {
  const { userId, type, message } = req.body;
  if (!userId || !type || !message) {
    throw new AppError(400, 'userId, type, and message are required');
  }
  const notification = await notificationService.create({ userId, type, message });
  res.status(201).json({ success: true, data: notification });
}
