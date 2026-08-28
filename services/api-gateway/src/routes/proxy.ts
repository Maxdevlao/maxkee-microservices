import { Router } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const services = {
  users: process.env.USER_SERVICE_URL || 'http://localhost:3001',
  orders: process.env.ORDER_SERVICE_URL || 'http://localhost:3002',
  products: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3003',
  notifications: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3004',
};

export const proxyRouter = Router();

proxyRouter.use(
  '/users',
  createProxyMiddleware({
    target: services.users,
    changeOrigin: true,
    pathRewrite: { '^/users': '/api/users' },
  })
);

proxyRouter.use(
  '/orders',
  createProxyMiddleware({
    target: services.orders,
    changeOrigin: true,
    pathRewrite: { '^/orders': '/api/orders' },
  })
);

proxyRouter.use(
  '/products',
  createProxyMiddleware({
    target: services.products,
    changeOrigin: true,
    pathRewrite: { '^/products': '/api/products' },
  })
);

proxyRouter.use(
  '/notifications',
  createProxyMiddleware({
    target: services.notifications,
    changeOrigin: true,
    pathRewrite: { '^/notifications': '/api/notifications' },
  })
);
