'use client';

import { useState, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Save, Sparkles } from 'lucide-react';

interface CodeEditorProps {
  file?: {
    path: string;
    content: string;
    language: string;
  };
  onSave?: (content: string) => void;
  onAiModify?: (instruction: string) => void;
}

export function CodeEditor({ file, onSave, onAiModify }: CodeEditorProps) {
  const [content, setContent] = useState(file?.content || '');
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiPanel, setShowAiPanel] = useState(false);
  const editorRef = useRef<any>(null);

  const handleEditorMount = (editor: any) => {
    editorRef.current = editor;
  };

  const handleSave = () => {
    if (onSave) {
      onSave(content);
    }
  };

  const handleAiModify = () => {
    if (onAiModify && aiPrompt) {
      onAiModify(aiPrompt);
      setAiPrompt('');
      setShowAiPanel(false);
    }
  };

  const formatCode = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument').run();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">{file?.path || 'Untitled'}</span>
          <span className="text-xs text-gray-400">{file?.language || 'typescript'}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAiPanel(!showAiPanel)}
            className="flex items-center gap-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 rounded text-sm"
          >
            <Sparkles className="w-4 h-4" />
            AI Modify
          </button>
          <button
            onClick={formatCode}
            className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded text-sm"
          >
            Format
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded text-sm"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>

      {/* AI Modification Panel */}
      {showAiPanel && (
        <div className="bg-purple-50 border-b p-4">
          <div className="max-w-4xl mx-auto">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tell AI how to modify this code:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., Add error handling and loading states"
                className="flex-1 px-4 py-2 border rounded"
                onKeyPress={(e) => e.key === 'Enter' && handleAiModify()}
              />
              <button
                onClick={handleAiModify}
                className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
              >
                Modify
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={file?.language || 'typescript'}
          value={content}
          onChange={(value) => setContent(value || '')}
          onMount={handleEditorMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            rulers: [80, 120],
            formatOnPaste: true,
            formatOnType: true,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            scrollBeyondLastLine: false,
          }}
        />
      </div>
    </div>
  );
}
