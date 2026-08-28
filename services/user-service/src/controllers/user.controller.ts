import { Request, Response } from 'express';
import { AppError } from '@maxkee/utils';
import * as userService from '../services/user.service';

export async function getAll(_req: Request, res: Response): Promise<void> {
  const users = await userService.findAll();
  res.json({ success: true, data: users });
}

export async function getById(req: Request, res: Response): Promise<void> {
  const user = await userService.findById(String(req.params.id));
  if (!user) {
    throw new AppError(404, 'User not found');
  }
  res.json({ success: true, data: user });
}

export async function create(req: Request, res: Response): Promise<void> {
  const { email, name, password } = req.body;
  if (!email || !name || !password) {
    throw new AppError(400, 'email, name, and password are required');
  }
  const user = await userService.create({ email, name, password });
  res.status(201).json({ success: true, data: user });
}
