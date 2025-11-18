import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AiModule } from './ai/ai.module';
import { ProjectsModule } from './projects/projects.module';
import { AuthModule } from './auth/auth.module';
import { DeploymentModule } from './deployment/deployment.module';
import { TemplatesModule } from './templates/templates.module';
import { CollaborationModule } from './collaboration/collaboration.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 10,
      },
    ]),
    AiModule,
    ProjectsModule,
    AuthModule,
    DeploymentModule,
    TemplatesModule,
    CollaborationModule,
    PaymentsModule,
  ],
})
export class AppModule {}
