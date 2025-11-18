import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DeploymentService, DeployToVercelDto } from './deployment.service';

@ApiTags('Deployment')
@Controller('deployment')
export class DeploymentController {
  constructor(private deploymentService: DeploymentService) {}

  @Post('vercel')
  @ApiOperation({ summary: 'Deploy project to Vercel' })
  @ApiResponse({ status: 201, description: 'Deployment started successfully' })
  async deployToVercel(@Body() dto: DeployToVercelDto) {
    return await this.deploymentService.deployToVercel(dto);
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'Get all deployments for a project' })
  @ApiResponse({ status: 200, description: 'Deployments retrieved successfully' })
  async getDeployments(@Param('projectId') projectId: string) {
    return await this.deploymentService.getDeployments(projectId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get deployment status' })
  @ApiResponse({ status: 200, description: 'Deployment status retrieved' })
  async getDeploymentStatus(@Param('id') id: string) {
    return await this.deploymentService.getDeploymentStatus(id);
  }
}
