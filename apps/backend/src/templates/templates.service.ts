import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

export interface CreateTemplateDto {
  name: string;
  description: string;
  category: string;
  price?: number;
  authorId?: string;
}

@Injectable()
export class TemplatesService {
  private readonly logger = new Logger(TemplatesService.name);

  constructor(private prisma: PrismaService) {}

  async findAll(category?: string) {
    return await this.prisma.template.findMany({
      where: category ? { category } : undefined,
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        _count: {
          select: { purchases: true },
        },
      },
    });
  }

  async findOne(id: string) {
    return await this.prisma.template.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        files: true,
      },
    });
  }

  async create(dto: CreateTemplateDto) {
    return await this.prisma.template.create({
      data: {
        name: dto.name,
        description: dto.description,
        category: dto.category,
        price: dto.price || 0,
        authorId: dto.authorId,
      },
    });
  }

  async purchase(templateId: string, userId: string) {
    const template = await this.prisma.template.findUnique({
      where: { id: templateId },
    });

    if (!template) {
      throw new Error('Template not found');
    }

    return await this.prisma.templatePurchase.create({
      data: {
        templateId,
        userId,
        price: template.price,
      },
    });
  }
}
