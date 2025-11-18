'use client';

import { ComponentNode } from './Canvas';
import { useState } from 'react';

interface PropertiesPanelProps {
  component: ComponentNode;
  onUpdate: (updates: Partial<ComponentNode>) => void;
}

export function PropertiesPanel({ component, onUpdate }: PropertiesPanelProps) {
  const [activeTab, setActiveTab] = useState<'props' | 'style'>('props');

  const updateProp = (key: string, value: any) => {
    onUpdate({
      props: {
        ...component.props,
        [key]: value,
      },
    });
  };

  const updateStyle = (key: string, value: any) => {
    onUpdate({
      style: {
        ...component.style,
        [key]: value,
      },
    });
  };

  return (
    <div className="w-80 bg-white border-l overflow-y-auto">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-sm text-gray-700">Properties</h3>
        <p className="text-xs text-gray-500 mt-1">{component.type}</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('props')}
          className={`flex-1 px-4 py-2 text-sm font-medium ${
            activeTab === 'props'
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600'
          }`}
        >
          Props
        </button>
        <button
          onClick={() => setActiveTab('style')}
          className={`flex-1 px-4 py-2 text-sm font-medium ${
            activeTab === 'style'
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600'
          }`}
        >
          Style
        </button>
      </div>

      <div className="p-4 space-y-4">
        {activeTab === 'props' ? (
          <>
            {/* Common Props */}
            {component.props.children !== undefined && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Text</label>
                <input
                  type="text"
                  value={component.props.children || ''}
                  onChange={(e) => updateProp('children', e.target.value)}
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
            )}

            {component.type === 'input' && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Placeholder
                </label>
                <input
                  type="text"
                  value={component.props.placeholder || ''}
                  onChange={(e) => updateProp('placeholder', e.target.value)}
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
            )}

            {component.type === 'img' && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="text"
                  value={component.props.src || ''}
                  onChange={(e) => updateProp('src', e.target.value)}
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
            )}

            {component.type === 'a' && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">URL</label>
                <input
                  type="text"
                  value={component.props.href || ''}
                  onChange={(e) => updateProp('href', e.target.value)}
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                CSS Classes
              </label>
              <input
                type="text"
                value={component.props.className || ''}
                onChange={(e) => updateProp('className', e.target.value)}
                className="w-full px-3 py-2 border rounded text-sm font-mono"
              />
            </div>
          </>
        ) : (
          <>
            {/* Style Properties */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Width</label>
                <input
                  type="text"
                  value={component.style.width || ''}
                  onChange={(e) => updateStyle('width', e.target.value)}
                  placeholder="auto"
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Height</label>
                <input
                  type="text"
                  value={component.style.height || ''}
                  onChange={(e) => updateStyle('height', e.target.value)}
                  placeholder="auto"
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Padding</label>
                <input
                  type="text"
                  value={component.style.padding || ''}
                  onChange={(e) => updateStyle('padding', e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Margin</label>
                <input
                  type="text"
                  value={component.style.margin || ''}
                  onChange={(e) => updateStyle('margin', e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Background Color
              </label>
              <input
                type="color"
                value={component.style.backgroundColor || '#ffffff'}
                onChange={(e) => updateStyle('backgroundColor', e.target.value)}
                className="w-full h-10 border rounded"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Text Color</label>
              <input
                type="color"
                value={component.style.color || '#000000'}
                onChange={(e) => updateStyle('color', e.target.value)}
                className="w-full h-10 border rounded"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
