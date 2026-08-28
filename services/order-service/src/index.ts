import dotenv from 'dotenv';
import { createApp } from './app';
import { createLogger } from '@maxkee/utils';

dotenv.config({ path: '../../.env' });

const logger = createLogger('order-service');
const port = Number(process.env.PORT) || 3002;

const app = createApp();

app.listen(port, () => {
  logger.info(`Order service running on port ${port}`);
});
