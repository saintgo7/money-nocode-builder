import { Test, TestingModule } from '@nestjs/testing';
import { AiService } from './ai.service';
import { CodeGeneratorService } from './code-generator.service';
import { CodeParserService } from './code-parser.service';
import { ConfigService } from '@nestjs/config';

describe('AiService', () => {
  let service: AiService;
  let codeGenerator: CodeGeneratorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AiService,
        CodeGeneratorService,
        CodeParserService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string) => {
              if (key === 'ANTHROPIC_API_KEY') return 'test-key';
              return null;
            }),
          },
        },
      ],
    }).compile();

    service = module.get<AiService>(AiService);
    codeGenerator = module.get<CodeGeneratorService>(CodeGeneratorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('generateApplication', () => {
    it('should generate application with valid template', async () => {
      const mockResult = {
        files: [
          {
            path: 'app/page.tsx',
            content: 'export default function Page() { return <div>Hello</div> }',
            language: 'typescript',
          },
        ],
        dependencies: { next: '14.2.0' },
        instructions: 'Run npm install',
      };

      jest.spyOn(codeGenerator, 'generateApp').mockResolvedValue(mockResult);

      const result = await service.generateApplication({
        prompt: 'Create a simple blog',
        template: 'blog',
      });

      expect(result).toBeDefined();
      expect(result.files.length).toBeGreaterThan(0);
      expect(result.dependencies).toBeDefined();
    });

    it('should throw error for invalid template', async () => {
      await expect(
        service.generateApplication({
          prompt: 'test',
          template: 'invalid-template',
        })
      ).rejects.toThrow();
    });
  });

  describe('modifyCode', () => {
    it('should modify code successfully', async () => {
      const mockModified = 'export default function UpdatedPage() {}';
      jest.spyOn(codeGenerator, 'modifyCode').mockResolvedValue(mockModified);

      const result = await service.modifyCode({
        filePath: 'app/page.tsx',
        currentCode: 'export default function Page() {}',
        modification: 'Add error handling',
      });

      expect(result).toBeDefined();
      expect(typeof result).toBe('string');
    });
  });

  describe('getTemplate', () => {
    it('should return correct template for ecommerce', () => {
      const template = (service as any).getTemplate('ecommerce');
      expect(template.name).toBe('E-commerce');
      expect(template.features).toContain('장바구니');
    });

    it('should return default template for unknown template name', () => {
      const template = (service as any).getTemplate('unknown');
      expect(template.name).toBe('Custom');
    });
  });
});
