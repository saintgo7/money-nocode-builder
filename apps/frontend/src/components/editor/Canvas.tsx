'use client';

import { useState } from 'react';
import { DndContext, DragEndEvent, DragStartEvent, DragOverlay } from '@dnd-kit/core';
import { ComponentPalette } from './ComponentPalette';
import { CanvasArea } from './CanvasArea';
import { PropertiesPanel } from './PropertiesPanel';
import { CodePreview } from './CodePreview';

export interface ComponentNode {
  id: string;
  type: string;
  props: Record<string, any>;
  children: ComponentNode[];
  style: React.CSSProperties;
}

export function Canvas() {
  const [components, setComponents] = useState<ComponentNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showCode, setShowCode] = useState(false);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over) {
      const newComponent: ComponentNode = {
        id: `component-${Date.now()}`,
        type: active.data.current?.type || 'div',
        props: active.data.current?.defaultProps || {},
        children: [],
        style: {},
      };

      setComponents((prev) => [...prev, newComponent]);
    }

    setActiveId(null);
  };

  const updateComponent = (id: string, updates: Partial<ComponentNode>) => {
    setComponents((prev) =>
      prev.map((comp) => (comp.id === id ? { ...comp, ...updates } : comp))
    );
  };

  const deleteComponent = (id: string) => {
    setComponents((prev) => prev.filter((comp) => comp.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const selectedComponent = components.find((c) => c.id === selectedId);

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="h-screen flex flex-col bg-gray-50">
        {/* Toolbar */}
        <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">Visual Editor</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">
                Desktop
              </button>
              <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">
                Tablet
              </button>
              <button className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200">
                Mobile
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowCode(!showCode)}
              className="px-4 py-2 text-sm bg-primary-600 text-white rounded hover:bg-primary-700"
            >
              {showCode ? 'Design' : 'Code'}
            </button>
            <button className="px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700">
              Save
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Component Palette */}
          <ComponentPalette />

          {/* Canvas Area */}
          <div className="flex-1 overflow-auto">
            {showCode ? (
              <CodePreview components={components} />
            ) : (
              <CanvasArea
                components={components}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onDelete={deleteComponent}
              />
            )}
          </div>

          {/* Properties Panel */}
          {selectedComponent && !showCode && (
            <PropertiesPanel
              component={selectedComponent}
              onUpdate={(updates) => updateComponent(selectedComponent.id, updates)}
            />
          )}
        </div>

        {/* Drag Overlay */}
        <DragOverlay>{activeId ? <div className="p-4 bg-white shadow-lg rounded">Dragging...</div> : null}</DragOverlay>
      </div>
    </DndContext>
  );
}
