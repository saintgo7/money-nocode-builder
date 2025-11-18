import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProjectsService, CreateProjectDto, UpdateFileDto } from './projects.service';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new project with AI generation' })
  @ApiResponse({ status: 201, description: 'Project created and generated successfully' })
  async create(@Body() dto: CreateProjectDto) {
    return await this.projectsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all projects for a user' })
  @ApiResponse({ status: 200, description: 'Projects retrieved successfully' })
  async findAll(@Query('userId') userId: string) {
    return await this.projectsService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single project with files' })
  @ApiResponse({ status: 200, description: 'Project retrieved successfully' })
  async findOne(@Param('id') id: string) {
    return await this.projectsService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update project metadata' })
  @ApiResponse({ status: 200, description: 'Project updated successfully' })
  async update(@Param('id') id: string, @Body() data: Partial<CreateProjectDto>) {
    return await this.projectsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a project' })
  @ApiResponse({ status: 200, description: 'Project deleted successfully' })
  async delete(@Param('id') id: string) {
    await this.projectsService.delete(id);
    return { message: 'Project deleted successfully' };
  }

  @Put(':id/files')
  @ApiOperation({ summary: 'Update a file in the project' })
  @ApiResponse({ status: 200, description: 'File updated successfully' })
  async updateFile(@Param('id') projectId: string, @Body() dto: UpdateFileDto) {
    return await this.projectsService.updateFile(projectId, dto);
  }

  @Delete(':id/files/:path')
  @ApiOperation({ summary: 'Delete a file from the project' })
  @ApiResponse({ status: 200, description: 'File deleted successfully' })
  async deleteFile(@Param('id') projectId: string, @Param('path') path: string) {
    await this.projectsService.deleteFile(projectId, path);
    return { message: 'File deleted successfully' };
  }

  @Post(':id/modify')
  @ApiOperation({ summary: 'Modify a file using AI' })
  @ApiResponse({ status: 200, description: 'File modified successfully' })
  async modifyFile(
    @Param('id') projectId: string,
    @Body() body: { filePath: string; modification: string }
  ) {
    return await this.projectsService.modifyFileWithAi(
      projectId,
      body.filePath,
      body.modification
    );
  }
}
