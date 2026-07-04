import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus() {
    return {
      application: 'BOB Studio',
      version: '0.1.0',
      status: 'Running',
      environment: 'Development',
      timestamp: new Date().toISOString(),
      services: {
        api: 'Online',
        database: 'Pending',
        ai: 'Pending',
        docker: 'Ready',
      },
    };
  }
}