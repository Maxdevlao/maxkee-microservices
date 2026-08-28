import { Router } from 'express';
import { asyncHandler } from '@maxkee/middleware';
import * as userController from '../controllers/user.controller';

export const userRouter = Router();

userRouter.get('/', asyncHandler(userController.getAll));
userRouter.get('/:id', asyncHandler(userController.getById));
userRouter.post('/', asyncHandler(userController.create));
