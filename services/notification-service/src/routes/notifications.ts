import { Router } from 'express';
import { asyncHandler } from '@maxkee/middleware';
import * as notificationController from '../controllers/notification.controller';

export const notificationRouter = Router();

notificationRouter.get('/', asyncHandler(notificationController.getAll));
notificationRouter.get('/user/:userId', asyncHandler(notificationController.getByUserId));
notificationRouter.post('/', asyncHandler(notificationController.create));
