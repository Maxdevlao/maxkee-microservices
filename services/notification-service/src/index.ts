import dotenv from 'dotenv';
import { createApp } from './app';
import { createLogger } from '@maxkee/utils';

dotenv.config({ path: '../../.env' });

const logger = createLogger('notification-service');
const port = Number(process.env.PORT) || 3004;

const app = createApp();

app.listen(port, () => {
  logger.info(`Notification service running on port ${port}`);
});
