import { Injectable, Logger } from '@nestjs/common';

export interface ParsedComponent {
  name: string;
  type: 'functional' | 'class';
  props: PropDefinition[];
  imports: string[];
  exports: string[];
}

export interface PropDefinition {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
}

@Injectable()
export class CodeParserService {
  private readonly logger = new Logger(CodeParserService.name);

  parseReactComponent(code: string): ParsedComponent {
    this.logger.log('Parsing React component');

    const componentName = this.extractComponentName(code);
    const imports = this.extractImports(code);
    const props = this.extractProps(code);
    const exports = this.extractExports(code);

    return {
      name: componentName,
      type: code.includes('function') || code.includes('=>') ? 'functional' : 'class',
      props,
      imports,
      exports,
    };
  }

  private extractComponentName(code: string): string {
    const match =
      code.match(/export\s+(?:default\s+)?function\s+(\w+)/) ||
      code.match(/const\s+(\w+)\s*=\s*\(/) ||
      code.match(/class\s+(\w+)/);

    return match ? match[1] : 'UnknownComponent';
  }

  private extractImports(code: string): string[] {
    const imports: string[] = [];
    const importRegex = /import\s+.*?from\s+['"](.+?)['"]/g;
    let match;

    while ((match = importRegex.exec(code)) !== null) {
      imports.push(match[1]);
    }

    return imports;
  }

  private extractProps(code: string): PropDefinition[] {
    const props: PropDefinition[] = [];

    // Extract from interface
    const interfaceMatch = code.match(/interface\s+\w+Props\s*\{([^}]+)\}/);
    if (interfaceMatch) {
      const propsCode = interfaceMatch[1];
      const propRegex = /(\w+)(\?)?:\s*([^;]+)/g;
      let match;

      while ((match = propRegex.exec(propsCode)) !== null) {
        props.push({
          name: match[1],
          type: match[3].trim(),
          required: !match[2],
        });
      }
    }

    return props;
  }

  private extractExports(code: string): string[] {
    const exports: string[] = [];
    const exportRegex = /export\s+(?:const|function|class|default)\s+(\w+)/g;
    let match;

    while ((match = exportRegex.exec(code)) !== null) {
      exports.push(match[1]);
    }

    return exports;
  }

  validateTypeScript(code: string): { valid: boolean; errors: string[] } {
    // Basic syntax validation
    const errors: string[] = [];

    // Check for unclosed braces
    const openBraces = (code.match(/\{/g) || []).length;
    const closeBraces = (code.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
      errors.push('Unclosed braces detected');
    }

    // Check for unclosed parentheses
    const openParens = (code.match(/\(/g) || []).length;
    const closeParens = (code.match(/\)/g) || []).length;
    if (openParens !== closeParens) {
      errors.push('Unclosed parentheses detected');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  extractDependencies(code: string): string[] {
    const dependencies = new Set<string>();
    const importRegex = /import\s+.*?from\s+['"]([^'"]+)['"]/g;
    let match;

    while ((match = importRegex.exec(code)) !== null) {
      const importPath = match[1];
      // Only include npm packages (not relative imports)
      if (!importPath.startsWith('.') && !importPath.startsWith('/')) {
        // Extract package name (handle scoped packages)
        const packageName = importPath.startsWith('@')
          ? importPath.split('/').slice(0, 2).join('/')
          : importPath.split('/')[0];
        dependencies.add(packageName);
      }
    }

    return Array.from(dependencies);
  }
}
