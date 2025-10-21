
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: false });
  app.use(cors({ origin: true, credentials: true }));
  const port = process.env.API_PORT || 3001;
  await app.listen(port as number);
  console.log(`API listening on http://localhost:${port}`);
}
bootstrap();
