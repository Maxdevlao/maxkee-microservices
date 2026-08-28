import dotenv from 'dotenv';
import { createApp } from './app';
import { createLogger } from '@maxkee/utils';

dotenv.config({ path: '../../.env' });

const logger = createLogger('user-service');
const port = Number(process.env.PORT) || 3001;

const app = createApp();

app.listen(port, () => {
  logger.info(`User service running on port ${port}`);
});
