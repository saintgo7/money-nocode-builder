import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../common/prisma.service';
import axios from 'axios';

export interface DeployToVercelDto {
  projectId: string;
  projectName: string;
}

@Injectable()
export class DeploymentService {
  private readonly logger = new Logger(DeploymentService.name);
  private vercelToken: string;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService
  ) {
    this.vercelToken = this.configService.get<string>('VERCEL_TOKEN') || '';
  }

  async deployToVercel(dto: DeployToVercelDto) {
    this.logger.log(`Deploying project ${dto.projectId} to Vercel`);

    // Create deployment record
    const deployment = await this.prisma.deployment.create({
      data: {
        projectId: dto.projectId,
        platform: 'vercel',
        status: 'BUILDING',
        url: '',
      },
    });

    try {
      // Get project files
      const project = await this.prisma.project.findUnique({
        where: { id: dto.projectId },
        include: { files: true },
      });

      if (!project) {
        throw new Error('Project not found');
      }

      // Prepare files for Vercel
      const files = project.files.map((file) => ({
        file: file.path,
        data: file.content,
      }));

      // Deploy to Vercel
      const response = await axios.post(
        'https://api.vercel.com/v13/deployments',
        {
          name: dto.projectName,
          files,
          projectSettings: {
            framework: 'nextjs',
            buildCommand: 'npm run build',
            outputDirectory: '.next',
          },
        },
        {
          headers: {
            Authorization: `Bearer ${this.vercelToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const deploymentUrl = response.data.url;

      // Update deployment record
      await this.prisma.deployment.update({
        where: { id: deployment.id },
        data: {
          status: 'READY',
          url: deploymentUrl,
        },
      });

      this.logger.log(`Project deployed successfully to ${deploymentUrl}`);

      return {
        id: deployment.id,
        url: deploymentUrl,
        status: 'READY',
      };
    } catch (error) {
      this.logger.error('Deployment failed:', error);

      await this.prisma.deployment.update({
        where: { id: deployment.id },
        data: { status: 'ERROR' },
      });

      throw error;
    }
  }

  async getDeployments(projectId: string) {
    return await this.prisma.deployment.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getDeploymentStatus(deploymentId: string) {
    return await this.prisma.deployment.findUnique({
      where: { id: deploymentId },
    });
  }
}
