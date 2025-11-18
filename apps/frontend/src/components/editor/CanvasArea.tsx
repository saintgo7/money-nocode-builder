'use client';

import { useDroppable } from '@dnd-kit/core';
import { ComponentNode } from './Canvas';
import { Trash2 } from 'lucide-react';

interface CanvasAreaProps {
  components: ComponentNode[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function CanvasArea({ components, selectedId, onSelect, onDelete }: CanvasAreaProps) {
  const { setNodeRef } = useDroppable({
    id: 'canvas',
  });

  const renderComponent = (component: ComponentNode) => {
    const isSelected = component.id === selectedId;
    const Tag = component.type as keyof JSX.IntrinsicElements;

    return (
      <div
        key={component.id}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(component.id);
        }}
        className={`relative group ${isSelected ? 'ring-2 ring-primary-500' : ''}`}
        style={component.style}
      >
        {/* Component */}
        <Tag {...component.props}>
          {component.props.children || component.children.map(renderComponent)}
        </Tag>

        {/* Hover/Select Overlay */}
        {isSelected && (
          <div className="absolute top-0 right-0 -mt-8 flex gap-1">
            <div className="px-2 py-1 bg-primary-600 text-white text-xs rounded">
              {component.type}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(component.id);
              }}
              className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={setNodeRef}
      className="min-h-full bg-white p-8"
      onClick={() => onSelect('')}
    >
      <div className="max-w-6xl mx-auto bg-white shadow-sm border rounded-lg p-8 min-h-[600px]">
        {components.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <p className="text-lg font-medium">Drop components here</p>
              <p className="text-sm">Drag components from the left palette to start building</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">{components.map(renderComponent)}</div>
        )}
      </div>
    </div>
  );
}
