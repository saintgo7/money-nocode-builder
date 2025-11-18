import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AiService, AiGenerateRequest, AiModifyRequest } from './ai.service';

@ApiTags('AI Code Generation')
@Controller('ai')
export class AiController {
  constructor(private aiService: AiService) {}

  @Post('generate')
  @ApiOperation({ summary: 'Generate a complete web application from prompt' })
  @ApiResponse({ status: 201, description: 'Application generated successfully' })
  async generateApp(@Body() request: AiGenerateRequest) {
    return await this.aiService.generateApplication(request);
  }

  @Post('modify')
  @ApiOperation({ summary: 'Modify existing code based on instructions' })
  @ApiResponse({ status: 200, description: 'Code modified successfully' })
  async modifyCode(@Body() request: AiModifyRequest) {
    const modifiedCode = await this.aiService.modifyCode(request);
    return { code: modifiedCode };
  }

  @Post('explain')
  @ApiOperation({ summary: 'Explain code in natural language' })
  @ApiResponse({ status: 200, description: 'Code explanation generated' })
  async explainCode(@Body() body: { code: string; language: string }) {
    const explanation = await this.aiService.explainCode(body.code, body.language);
    return { explanation };
  }

  @Post('schema')
  @ApiOperation({ summary: 'Generate database schema from description' })
  @ApiResponse({ status: 201, description: 'Schema generated successfully' })
  async generateSchema(@Body() body: { description: string }) {
    const schema = await this.aiService.generateDatabaseSchema(body.description);
    return { schema };
  }

  @Post('parse')
  @ApiOperation({ summary: 'Parse React component and extract metadata' })
  @ApiResponse({ status: 200, description: 'Component parsed successfully' })
  async parseComponent(@Body() body: { code: string }) {
    const parsed = await this.aiService.parseComponent(body.code);
    return parsed;
  }

  @Post('validate')
  @ApiOperation({ summary: 'Validate TypeScript code syntax' })
  @ApiResponse({ status: 200, description: 'Code validated' })
  async validateCode(@Body() body: { code: string }) {
    const validation = await this.aiService.validateCode(body.code);
    return validation;
  }
}
