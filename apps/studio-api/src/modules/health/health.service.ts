import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHealth() {
    return {
      status: 'healthy',
      api: 'online',
      database: 'pending',
      ai: 'pending',
      docker: 'ready',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}