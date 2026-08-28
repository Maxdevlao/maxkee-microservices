import { Notification } from '@maxkee/types';
import { generateId } from '@maxkee/utils';

const notifications: Map<string, Notification> = new Map();

export async function findAll(): Promise<Notification[]> {
  return Array.from(notifications.values());
}

export async function findByUserId(userId: string): Promise<Notification[]> {
  return Array.from(notifications.values()).filter((n) => n.userId === userId);
}

export async function create(dto: {
  userId: string;
  type: string;
  message: string;
}): Promise<Notification> {
  const notification: Notification = {
    id: generateId(),
    userId: dto.userId,
    type: dto.type,
    message: dto.message,
    read: false,
    createdAt: new Date(),
  };
  notifications.set(notification.id, notification);
  return notification;
}
