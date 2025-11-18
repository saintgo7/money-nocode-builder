import { Test, TestingModule } from '@nestjs/testing';
import { TemplatesService } from './templates.service';
import { PrismaService } from '../prisma/prisma.service';

describe('TemplatesService', () => {
  let service: TemplatesService;
  let prisma: PrismaService;

  const mockPrismaService = {
    template: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TemplatesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<TemplatesService>(TemplatesService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all templates', async () => {
      const mockTemplates = [
        {
          id: '1',
          name: 'Blog Template',
          category: 'blog',
          description: 'A blog template',
          price: 0,
          features: ['SEO', 'Comments'],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'E-commerce Template',
          category: 'ecommerce',
          description: 'An e-commerce template',
          price: 29,
          features: ['Cart', 'Checkout'],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockPrismaService.template.findMany.mockResolvedValue(mockTemplates);

      const result = await service.findAll();

      expect(result).toEqual(mockTemplates);
      expect(prisma.template.findMany).toHaveBeenCalledTimes(1);
    });

    it('should filter templates by category', async () => {
      const mockTemplates = [
        {
          id: '1',
          name: 'Blog Template',
          category: 'blog',
          description: 'A blog template',
          price: 0,
          features: ['SEO'],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockPrismaService.template.findMany.mockResolvedValue(mockTemplates);

      const result = await service.findAll({ category: 'blog' });

      expect(result).toEqual(mockTemplates);
      expect(prisma.template.findMany).toHaveBeenCalledWith({
        where: { category: 'blog' },
      });
    });
  });

  describe('findOne', () => {
    it('should return a single template', async () => {
      const mockTemplate = {
        id: '1',
        name: 'Blog Template',
        category: 'blog',
        description: 'A blog template',
        price: 0,
        features: ['SEO'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.template.findUnique.mockResolvedValue(mockTemplate);

      const result = await service.findOne('1');

      expect(result).toEqual(mockTemplate);
      expect(prisma.template.findUnique).toHaveBeenCalledWith({
        where: { id: '1' },
      });
    });

    it('should return null if template not found', async () => {
      mockPrismaService.template.findUnique.mockResolvedValue(null);

      const result = await service.findOne('999');

      expect(result).toBeNull();
    });
  });

  describe('create', () => {
    it('should create a new template', async () => {
      const createDto = {
        name: 'New Template',
        category: 'portfolio',
        description: 'A portfolio template',
        price: 0,
        features: ['Responsive', 'Modern'],
      };

      const mockTemplate = {
        id: '1',
        ...createDto,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.template.create.mockResolvedValue(mockTemplate);

      const result = await service.create(createDto);

      expect(result).toEqual(mockTemplate);
      expect(prisma.template.create).toHaveBeenCalledWith({
        data: createDto,
      });
    });
  });
});
