import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic from '@anthropic-ai/sdk';

export interface GeneratedFile {
  path: string;
  content: string;
  language: string;
  description?: string;
}

export interface GenerationResult {
  files: GeneratedFile[];
  dependencies: Record<string, string>;
  instructions: string;
  databaseSchema?: string;
  apiRoutes?: string[];
}

export interface AppTemplate {
  name: string;
  description: string;
  framework: 'nextjs' | 'react' | 'vue';
  features: string[];
}

@Injectable()
export class CodeGeneratorService {
  private readonly logger = new Logger(CodeGeneratorService.name);
  private anthropic: Anthropic;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('ANTHROPIC_API_KEY');
    if (!apiKey) {
      this.logger.warn('ANTHROPIC_API_KEY not found. AI features will be disabled.');
    }
    this.anthropic = new Anthropic({ apiKey });
  }

  async generateApp(prompt: string, template: AppTemplate): Promise<GenerationResult> {
    this.logger.log(`Generating app with prompt: ${prompt}`);

    const systemPrompt = this.buildSystemPrompt(template);
    const userPrompt = this.buildUserPrompt(prompt, template);

    try {
      const response = await this.anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 8000,
        temperature: 0.7,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      });

      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      return this.parseGeneratedCode(content.text);
    } catch (error) {
      this.logger.error('Failed to generate app:', error);
      throw error;
    }
  }

  async modifyCode(
    existingCode: string,
    filePath: string,
    modification: string
  ): Promise<string> {
    this.logger.log(`Modifying code at ${filePath}`);

    const systemPrompt = `당신은 전문 코드 리팩토링 전문가입니다.
기존 코드를 분석하고 사용자의 요구사항에 맞게 수정합니다.

수정 규칙:
1. 기존 코드의 스타일과 패턴을 유지합니다
2. 타입 안전성을 보장합니다
3. 불필요한 변경은 하지 않습니다
4. 주석을 추가하여 변경 사항을 설명합니다
5. 수정된 전체 코드를 반환합니다`;

    const userPrompt = `파일 경로: ${filePath}

기존 코드:
\`\`\`
${existingCode}
\`\`\`

요청사항: ${modification}

수정된 전체 코드를 반환해주세요.`;

    try {
      const response = await this.anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        temperature: 0.5,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      });

      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      return this.extractCodeFromResponse(content.text);
    } catch (error) {
      this.logger.error('Failed to modify code:', error);
      throw error;
    }
  }

  async explainCode(code: string, language: string): Promise<string> {
    this.logger.log(`Explaining ${language} code`);

    const systemPrompt = `당신은 코드 교육 전문가입니다.
코드를 분석하고 초보자도 이해할 수 있도록 친절하게 설명합니다.

설명 규칙:
1. 전체적인 목적을 먼저 설명합니다
2. 주요 로직을 단계별로 설명합니다
3. 사용된 라이브러리와 패턴을 설명합니다
4. 개선 가능한 부분을 제안합니다`;

    const userPrompt = `다음 ${language} 코드를 설명해주세요:

\`\`\`${language}
${code}
\`\`\``;

    try {
      const response = await this.anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        temperature: 0.3,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      });

      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      return content.text;
    } catch (error) {
      this.logger.error('Failed to explain code:', error);
      throw error;
    }
  }

  async generateDatabaseSchema(description: string): Promise<string> {
    this.logger.log('Generating database schema');

    const systemPrompt = `당신은 데이터베이스 설계 전문가입니다.
사용자의 요구사항을 분석하여 Prisma 스키마를 생성합니다.

생성 규칙:
1. Prisma 스키마 형식을 정확하게 따릅니다
2. 관계를 명확하게 정의합니다 (1:1, 1:N, N:M)
3. 인덱스와 제약조건을 추가합니다
4. createdAt, updatedAt 필드를 포함합니다
5. id는 cuid()를 사용합니다`;

    const userPrompt = `다음 요구사항에 맞는 Prisma 스키마를 생성해주세요:

${description}

완전한 Prisma 스키마를 반환해주세요.`;

    try {
      const response = await this.anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 3000,
        temperature: 0.5,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      });

      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      return this.extractCodeFromResponse(content.text);
    } catch (error) {
      this.logger.error('Failed to generate database schema:', error);
      throw error;
    }
  }

  private buildSystemPrompt(template: AppTemplate): string {
    return `당신은 세계 최고 수준의 풀스택 개발자입니다.
사용자의 요구사항을 분석하여 완전한 웹 애플리케이션 코드를 생성합니다.

생성 규칙:
1. 프레임워크: ${template.framework === 'nextjs' ? 'Next.js 14 App Router' : template.framework}
2. TypeScript 필수 사용
3. TailwindCSS로 스타일링
4. Prisma ORM으로 데이터베이스 (PostgreSQL)
5. NextAuth.js로 인증 시스템
6. API는 RESTful 또는 tRPC
7. 반응형 디자인 (모바일, 태블릿, 데스크톱)
8. 접근성 (a11y) 고려
9. SEO 최적화
10. 에러 처리 및 로딩 상태

템플릿 정보:
- 이름: ${template.name}
- 설명: ${template.description}
- 기능: ${template.features.join(', ')}

응답 형식:
JSON 형태로 다음 구조를 반환해주세요:

{
  "files": [
    {
      "path": "app/page.tsx",
      "content": "파일 내용",
      "language": "typescript",
      "description": "파일 설명"
    }
  ],
  "dependencies": {
    "next": "14.2.0",
    "react": "^18.3.0"
  },
  "instructions": "설치 및 실행 방법",
  "databaseSchema": "Prisma 스키마",
  "apiRoutes": ["/api/auth", "/api/users"]
}`;
  }

  private buildUserPrompt(prompt: string, template: AppTemplate): string {
    return `다음 요구사항에 맞는 웹 애플리케이션을 생성해주세요:

${prompt}

템플릿: ${template.name}

중요: 완전히 작동하는 코드를 생성해주세요. 모든 필수 파일을 포함해야 합니다.`;
  }

  private parseGeneratedCode(response: string): GenerationResult {
    try {
      // Try to parse as JSON first
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          files: parsed.files || [],
          dependencies: parsed.dependencies || {},
          instructions: parsed.instructions || '',
          databaseSchema: parsed.databaseSchema,
          apiRoutes: parsed.apiRoutes,
        };
      }

      // Fallback: extract code blocks manually
      return this.extractCodeBlocksManually(response);
    } catch (error) {
      this.logger.error('Failed to parse generated code:', error);
      throw new Error('Failed to parse AI response');
    }
  }

  private extractCodeBlocksManually(response: string): GenerationResult {
    const files: GeneratedFile[] = [];
    const codeBlockRegex = /```(\w+)?\s*\n([\s\S]*?)```/g;
    let match;

    while ((match = codeBlockRegex.exec(response)) !== null) {
      const language = match[1] || 'typescript';
      const content = match[2].trim();

      // Try to extract file path from comments
      const pathMatch = content.match(/^\/\/ (.+\.(?:tsx?|jsx?|css|json))/);
      const path = pathMatch ? pathMatch[1] : `generated-${files.length}.${language}`;

      files.push({
        path,
        content,
        language,
      });
    }

    return {
      files,
      dependencies: {},
      instructions: 'Run npm install and then npm run dev',
    };
  }

  private extractCodeFromResponse(response: string): string {
    const codeBlockMatch = response.match(/```[\w]*\n([\s\S]*?)```/);
    if (codeBlockMatch) {
      return codeBlockMatch[1].trim();
    }
    return response.trim();
  }
}
