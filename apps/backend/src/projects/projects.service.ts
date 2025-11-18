import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { AiService } from '../ai/ai.service';

export interface CreateProjectDto {
  name: string;
  description?: string;
  template: string;
  prompt: string;
  userId: string;
}

export interface UpdateFileDto {
  path: string;
  content: string;
}

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(
    private prisma: PrismaService,
    private aiService: AiService
  ) {}

  async create(dto: CreateProjectDto) {
    this.logger.log(`Creating project: ${dto.name}`);

    // Create project
    const project = await this.prisma.project.create({
      data: {
        name: dto.name,
        description: dto.description,
        template: dto.template,
        userId: dto.userId,
        status: 'BUILDING',
      },
    });

    // Generate code with AI
    try {
      const result = await this.aiService.generateApplication({
        prompt: dto.prompt,
        template: dto.template,
      });

      // Save generated files
      await this.prisma.file.createMany({
        data: result.files.map((file) => ({
          projectId: project.id,
          path: file.path,
          content: file.content,
          language: file.language,
          size: file.content.length,
        })),
      });

      // Update project status
      await this.prisma.project.update({
        where: { id: project.id },
        data: { status: 'READY' },
      });

      this.logger.log(`Project ${project.id} generated successfully`);
    } catch (error) {
      this.logger.error(`Failed to generate project ${project.id}:`, error);

      await this.prisma.project.update({
        where: { id: project.id },
        data: { status: 'ERROR' },
      });

      throw error;
    }

    return this.findOne(project.id);
  }

  async findAll(userId: string) {
    return await this.prisma.project.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: {
          select: { files: true, deployments: true },
        },
      },
    });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        files: {
          orderBy: { path: 'asc' },
        },
        deployments: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
        collaborators: true,
      },
    });

    if (!project) {
      throw new NotFoundException(`Project ${id} not found`);
    }

    return project;
  }

  async update(id: string, data: Partial<CreateProjectDto>) {
    return await this.prisma.project.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
      },
    });
  }

  async delete(id: string) {
    await this.prisma.project.delete({
      where: { id },
    });

    this.logger.log(`Project ${id} deleted`);
  }

  async updateFile(projectId: string, dto: UpdateFileDto) {
    const file = await this.prisma.file.findFirst({
      where: {
        projectId,
        path: dto.path,
      },
    });

    if (!file) {
      // Create new file
      return await this.prisma.file.create({
        data: {
          projectId,
          path: dto.path,
          content: dto.content,
          language: this.detectLanguage(dto.path),
          size: dto.content.length,
        },
      });
    }

    // Update existing file
    return await this.prisma.file.update({
      where: { id: file.id },
      data: {
        content: dto.content,
        size: dto.content.length,
      },
    });
  }

  async deleteFile(projectId: string, path: string) {
    await this.prisma.file.deleteMany({
      where: {
        projectId,
        path,
      },
    });

    this.logger.log(`File ${path} deleted from project ${projectId}`);
  }

  async modifyFileWithAi(projectId: string, filePath: string, modification: string) {
    const file = await this.prisma.file.findFirst({
      where: {
        projectId,
        path: filePath,
      },
    });

    if (!file) {
      throw new NotFoundException(`File ${filePath} not found`);
    }

    const modifiedCode = await this.aiService.modifyCode({
      filePath,
      currentCode: file.content,
      modification,
    });

    return await this.prisma.file.update({
      where: { id: file.id },
      data: {
        content: modifiedCode,
        size: modifiedCode.length,
      },
    });
  }

  private detectLanguage(filePath: string): string {
    const ext = filePath.split('.').pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      ts: 'typescript',
      tsx: 'typescript',
      js: 'javascript',
      jsx: 'javascript',
      css: 'css',
      scss: 'scss',
      json: 'json',
      md: 'markdown',
      html: 'html',
    };

    return languageMap[ext || ''] || 'plaintext';
  }
}
