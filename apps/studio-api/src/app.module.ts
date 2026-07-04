import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './modules/health/health.controller';
import { HealthService } from './modules/health/health.service';
import { SystemModule } from './modules/system/system.module';
import { CommandCenterModule } from './modules/command-center/command-center.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [SystemModule, CommandCenterModule, AiModule],
  controllers: [AppController, HealthController],
  providers: [AppService, HealthService],
})
export class AppModule {}
