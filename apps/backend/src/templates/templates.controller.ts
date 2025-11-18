import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TemplatesService, CreateTemplateDto } from './templates.service';

@ApiTags('Templates')
@Controller('templates')
export class TemplatesController {
  constructor(private templatesService: TemplatesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all templates' })
  @ApiResponse({ status: 200, description: 'Templates retrieved successfully' })
  async findAll(@Query('category') category?: string) {
    return await this.templatesService.findAll(category);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single template with files' })
  @ApiResponse({ status: 200, description: 'Template retrieved successfully' })
  async findOne(@Param('id') id: string) {
    return await this.templatesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new template' })
  @ApiResponse({ status: 201, description: 'Template created successfully' })
  async create(@Body() dto: CreateTemplateDto) {
    return await this.templatesService.create(dto);
  }

  @Post(':id/purchase')
  @ApiOperation({ summary: 'Purchase a template' })
  @ApiResponse({ status: 201, description: 'Template purchased successfully' })
  async purchase(@Param('id') templateId: string, @Body() body: { userId: string }) {
    return await this.templatesService.purchase(templateId, body.userId);
  }
}
