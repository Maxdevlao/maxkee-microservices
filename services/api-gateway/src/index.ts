import dotenv from 'dotenv';
import { createApp } from './app';
import { createLogger } from '@maxkee/utils';

dotenv.config({ path: '../../.env' });

const logger = createLogger('api-gateway');
const port = Number(process.env.GATEWAY_PORT) || 3000;

const app = createApp();

app.listen(port, () => {
  logger.info(`API Gateway running on port ${port}`);
});
