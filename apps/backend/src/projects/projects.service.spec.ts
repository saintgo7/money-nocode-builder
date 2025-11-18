import { Test, TestingModule } from '@nestjs/testing';
import { ProjectsService } from './projects.service';
import { PrismaService } from '../common/prisma.service';
import { AiService } from '../ai/ai.service';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let prisma: PrismaService;

  const mockPrismaService = {
    project: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    file: {
      createMany: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
      deleteMany: jest.fn(),
    },
  };

  const mockAiService = {
    generateApplication: jest.fn(),
    modifyCode: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: AiService,
          useValue: mockAiService,
        },
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a project with AI generation', async () => {
      const mockProject = {
        id: '1',
        name: 'Test Project',
        template: 'blog',
        status: 'BUILDING',
        userId: 'user1',
      };

      const mockGeneration = {
        files: [
          {
            path: 'app/page.tsx',
            content: 'test content',
            language: 'typescript',
          },
        ],
        dependencies: {},
        instructions: 'test',
      };

      mockPrismaService.project.create.mockResolvedValue(mockProject);
      mockAiService.generateApplication.mockResolvedValue(mockGeneration);
      mockPrismaService.file.createMany.mockResolvedValue({ count: 1 });
      mockPrismaService.project.update.mockResolvedValue({
        ...mockProject,
        status: 'READY',
      });
      mockPrismaService.project.findUnique.mockResolvedValue({
        ...mockProject,
        files: [],
      });

      const result = await service.create({
        name: 'Test Project',
        template: 'blog',
        prompt: 'Create a blog',
        userId: 'user1',
      });

      expect(result).toBeDefined();
      expect(mockPrismaService.project.create).toHaveBeenCalled();
      expect(mockAiService.generateApplication).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all projects for a user', async () => {
      const mockProjects = [
        { id: '1', name: 'Project 1', userId: 'user1' },
        { id: '2', name: 'Project 2', userId: 'user1' },
      ];

      mockPrismaService.project.findMany.mockResolvedValue(mockProjects);

      const result = await service.findAll('user1');

      expect(result).toEqual(mockProjects);
      expect(mockPrismaService.project.findMany).toHaveBeenCalledWith({
        where: { userId: 'user1' },
        orderBy: { updatedAt: 'desc' },
        include: {
          _count: {
            select: { files: true, deployments: true },
          },
        },
      });
    });
  });
});
