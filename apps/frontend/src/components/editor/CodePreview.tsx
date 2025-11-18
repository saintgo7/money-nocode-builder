'use client';

import { ComponentNode } from './Canvas';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodePreviewProps {
  components: ComponentNode[];
}

export function CodePreview({ components }: CodePreviewProps) {
  const [copied, setCopied] = useState(false);

  const generateJSX = (component: ComponentNode, indent: number = 0): string => {
    const spaces = '  '.repeat(indent);
    const Tag = component.type;

    const propsString = Object.entries(component.props)
      .filter(([key]) => key !== 'children')
      .map(([key, value]) => {
        if (typeof value === 'string') {
          return `${key}="${value}"`;
        }
        return `${key}={${JSON.stringify(value)}}`;
      })
      .join(' ');

    const styleString =
      Object.keys(component.style).length > 0
        ? ` style={${JSON.stringify(component.style)}}`
        : '';

    const hasChildren =
      component.children.length > 0 || typeof component.props.children === 'string';

    if (!hasChildren) {
      return `${spaces}<${Tag}${propsString ? ' ' + propsString : ''}${styleString} />`;
    }

    const childrenContent =
      typeof component.props.children === 'string'
        ? component.props.children
        : component.children.map((child) => generateJSX(child, indent + 1)).join('\n');

    return `${spaces}<${Tag}${propsString ? ' ' + propsString : ''}${styleString}>
${childrenContent}
${spaces}</${Tag}>`;
  };

  const generateCode = () => {
    return `export default function Page() {
  return (
    <>
${components.map((comp) => generateJSX(comp, 3)).join('\n')}
    </>
  );
}`;
  };

  const code = generateCode();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full bg-gray-900 text-gray-100 p-6 overflow-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Generated Code</h3>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        </div>

        <pre className="bg-gray-800 rounded-lg p-6 overflow-x-auto">
          <code className="text-sm font-mono">{code}</code>
        </pre>
      </div>
    </div>
  );
}
