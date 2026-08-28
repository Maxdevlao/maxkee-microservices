import dotenv from 'dotenv';
import { createApp } from './app';
import { createLogger } from '@maxkee/utils';

dotenv.config({ path: '../../.env' });

const logger = createLogger('product-service');
const port = Number(process.env.PORT) || 3003;

const app = createApp();

app.listen(port, () => {
  logger.info(`Product service running on port ${port}`);
});
