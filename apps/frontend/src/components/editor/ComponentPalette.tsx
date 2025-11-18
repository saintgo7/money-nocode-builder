'use client';

import { useDraggable } from '@dnd-kit/core';
import {
  Layout,
  Type,
  Image as ImageIcon,
  Square,
  List,
  Grid3x3,
  Box,
  FileText,
  Link as LinkIcon,
  ChevronRight
} from 'lucide-react';

interface ComponentType {
  id: string;
  name: string;
  type: string;
  icon: React.ReactNode;
  category: string;
  defaultProps: Record<string, any>;
}

const COMPONENTS: ComponentType[] = [
  {
    id: 'container',
    name: 'Container',
    type: 'div',
    icon: <Box className="w-5 h-5" />,
    category: 'Layout',
    defaultProps: { className: 'container mx-auto px-4' },
  },
  {
    id: 'flex',
    name: 'Flex Container',
    type: 'div',
    icon: <Layout className="w-5 h-5" />,
    category: 'Layout',
    defaultProps: { className: 'flex gap-4' },
  },
  {
    id: 'grid',
    name: 'Grid',
    type: 'div',
    icon: <Grid3x3 className="w-5 h-5" />,
    category: 'Layout',
    defaultProps: { className: 'grid grid-cols-3 gap-4' },
  },
  {
    id: 'heading',
    name: 'Heading',
    type: 'h1',
    icon: <Type className="w-5 h-5" />,
    category: 'Typography',
    defaultProps: { children: 'Heading', className: 'text-4xl font-bold' },
  },
  {
    id: 'paragraph',
    name: 'Paragraph',
    type: 'p',
    icon: <FileText className="w-5 h-5" />,
    category: 'Typography',
    defaultProps: { children: 'Paragraph text', className: 'text-gray-600' },
  },
  {
    id: 'button',
    name: 'Button',
    type: 'button',
    icon: <Square className="w-5 h-5" />,
    category: 'Forms',
    defaultProps: {
      children: 'Button',
      className: 'px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700'
    },
  },
  {
    id: 'input',
    name: 'Input',
    type: 'input',
    icon: <FileText className="w-5 h-5" />,
    category: 'Forms',
    defaultProps: {
      placeholder: 'Enter text...',
      className: 'px-4 py-2 border rounded'
    },
  },
  {
    id: 'image',
    name: 'Image',
    type: 'img',
    icon: <ImageIcon className="w-5 h-5" />,
    category: 'Media',
    defaultProps: {
      src: '/placeholder.png',
      alt: 'Image',
      className: 'w-full h-auto'
    },
  },
  {
    id: 'link',
    name: 'Link',
    type: 'a',
    icon: <LinkIcon className="w-5 h-5" />,
    category: 'Navigation',
    defaultProps: {
      href: '#',
      children: 'Link',
      className: 'text-primary-600 hover:underline'
    },
  },
];

function DraggableComponent({ component }: { component: ComponentType }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: component.id,
    data: component,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="flex items-center gap-2 p-3 bg-white border rounded cursor-move hover:border-primary-500 hover:shadow-sm transition-all"
    >
      <div className="text-gray-600">{component.icon}</div>
      <span className="text-sm font-medium">{component.name}</span>
    </div>
  );
}

export function ComponentPalette() {
  const categories = Array.from(new Set(COMPONENTS.map((c) => c.category)));

  return (
    <div className="w-64 bg-white border-r overflow-y-auto">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-sm text-gray-700">Components</h3>
      </div>

      <div className="p-2">
        {categories.map((category) => (
          <div key={category} className="mb-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2 px-2">
              {category}
            </h4>
            <div className="space-y-1">
              {COMPONENTS.filter((c) => c.category === category).map((component) => (
                <DraggableComponent key={component.id} component={component} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
