import { Injectable, Logger } from '@nestjs/common';
import { CodeGeneratorService, AppTemplate, GenerationResult } from './code-generator.service';
import { CodeParserService } from './code-parser.service';

export interface AiGenerateRequest {
  prompt: string;
  template: string;
  features?: string[];
}

export interface AiModifyRequest {
  filePath: string;
  currentCode: string;
  modification: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor(
    private codeGenerator: CodeGeneratorService,
    private codeParser: CodeParserService
  ) {}

  async generateApplication(request: AiGenerateRequest): Promise<GenerationResult> {
    this.logger.log(`Generating application: ${request.template}`);

    const template = this.getTemplate(request.template);
    if (request.features) {
      template.features.push(...request.features);
    }

    return await this.codeGenerator.generateApp(request.prompt, template);
  }

  async modifyCode(request: AiModifyRequest): Promise<string> {
    this.logger.log(`Modifying code: ${request.filePath}`);

    return await this.codeGenerator.modifyCode(
      request.currentCode,
      request.filePath,
      request.modification
    );
  }

  async explainCode(code: string, language: string): Promise<string> {
    return await this.codeGenerator.explainCode(code, language);
  }

  async generateDatabaseSchema(description: string): Promise<string> {
    return await this.codeGenerator.generateDatabaseSchema(description);
  }

  async parseComponent(code: string) {
    return this.codeParser.parseReactComponent(code);
  }

  async validateCode(code: string) {
    return this.codeParser.validateTypeScript(code);
  }

  private getTemplate(templateName: string): AppTemplate {
    const templates: Record<string, AppTemplate> = {
      ecommerce: {
        name: 'E-commerce',
        description: '온라인 쇼핑몰',
        framework: 'nextjs',
        features: [
          '상품 목록 및 상세',
          '장바구니',
          '결제 시스템',
          '주문 관리',
          '사용자 인증',
          '관리자 대시보드',
        ],
      },
      saas: {
        name: 'SaaS Dashboard',
        description: 'SaaS 대시보드',
        framework: 'nextjs',
        features: ['대시보드', '사용자 관리', '구독 관리', '분석 차트', 'API 키 관리', '팀 협업'],
      },
      blog: {
        name: 'Blog/CMS',
        description: '블로그 및 CMS',
        framework: 'nextjs',
        features: [
          '글 작성 및 편집',
          '카테고리 관리',
          '댓글 시스템',
          'SEO 최적화',
          '이미지 업로드',
          '태그 시스템',
        ],
      },
      landing: {
        name: 'Landing Page',
        description: '랜딩 페이지',
        framework: 'nextjs',
        features: [
          '히어로 섹션',
          '기능 소개',
          '가격 정보',
          '고객 후기',
          'CTA 버튼',
          '이메일 수집',
        ],
      },
      admin: {
        name: 'Admin Panel',
        description: '관리자 패널',
        framework: 'nextjs',
        features: [
          '대시보드',
          '데이터 테이블',
          'CRUD 작업',
          '권한 관리',
          '통계 차트',
          '설정 관리',
        ],
      },
      social: {
        name: 'Social Network',
        description: '소셜 네트워크',
        framework: 'nextjs',
        features: [
          '프로필 관리',
          '게시물 작성',
          '팔로우 시스템',
          '좋아요 및 댓글',
          '실시간 알림',
          '메시징',
        ],
      },
    };

    return (
      templates[templateName] || {
        name: 'Custom',
        description: '커스텀 애플리케이션',
        framework: 'nextjs',
        features: [],
      }
    );
  }
}
