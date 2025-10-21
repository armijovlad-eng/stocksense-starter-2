
import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { LessonsController } from './lessons.controller';
import { CoachController } from './coach.controller';
import { Pool } from 'pg';

const poolProvider = {
  provide: 'PG',
  useFactory: async () => {
    const pool = new Pool({ connectionString: process.env.API_DATABASE_URL });
    return pool;
  }
};

@Module({
  controllers: [HealthController, LessonsController, CoachController],
  providers: [poolProvider],
  exports: ['PG']
})
export class AppModule {}
