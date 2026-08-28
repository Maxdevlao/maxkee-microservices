import { Router } from 'express';
import { asyncHandler } from '@maxkee/middleware';
import * as orderController from '../controllers/order.controller';

export const orderRouter = Router();

orderRouter.get('/', asyncHandler(orderController.getAll));
orderRouter.get('/:id', asyncHandler(orderController.getById));
orderRouter.post('/', asyncHandler(orderController.create));
