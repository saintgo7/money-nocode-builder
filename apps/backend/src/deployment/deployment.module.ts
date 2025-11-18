import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DeploymentService } from './deployment.service';
import { DeploymentController } from './deployment.controller';
import { PrismaService } from '../common/prisma.service';

@Module({
  imports: [ConfigModule],
  controllers: [DeploymentController],
  providers: [DeploymentService, PrismaService],
  exports: [DeploymentService],
})
export class DeploymentModule {}
