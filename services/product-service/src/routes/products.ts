import { Router } from 'express';
import { asyncHandler } from '@maxkee/middleware';
import * as productController from '../controllers/product.controller';

export const productRouter = Router();

productRouter.get('/', asyncHandler(productController.getAll));
productRouter.get('/:id', asyncHandler(productController.getById));
productRouter.post('/', asyncHandler(productController.create));
