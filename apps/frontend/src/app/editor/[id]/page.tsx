'use client';

import { useState } from 'react';
import { CodeEditor } from '@/components/editor/CodeEditor';
import { Canvas } from '@/components/editor/Canvas';
import { FolderTree, Code, Layout, Settings, Play, Cloud } from 'lucide-react';

interface File {
  path: string;
  content: string;
  language: string;
}

export default function EditorPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<'code' | 'visual'>('code');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([
    {
      path: 'app/page.tsx',
      content: `export default function Page() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Welcome</h1>
      <p className="text-gray-600 mt-4">Your app is ready!</p>
    </div>
  );
}`,
      language: 'typescript',
    },
    {
      path: 'app/layout.tsx',
      content: `export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`,
      language: 'typescript',
    },
  ]);

  const handleSave = (content: string) => {
    if (selectedFile) {
      setFiles((prev) =>
        prev.map((f) => (f.path === selectedFile.path ? { ...f, content } : f))
      );
    }
  };

  const handleAiModify = async (instruction: string) => {
    // In real app, this would call the API
    console.log('AI modify:', instruction);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Nav */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold">Project Editor</h1>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium ${
                activeTab === 'code'
                  ? 'bg-white shadow-sm text-primary-600'
                  : 'text-gray-600'
              }`}
            >
              <Code className="w-4 h-4" />
              Code
            </button>
            <button
              onClick={() => setActiveTab('visual')}
              className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium ${
                activeTab === 'visual'
                  ? 'bg-white shadow-sm text-primary-600'
                  : 'text-gray-600'
              }`}
            >
              <Layout className="w-4 h-4" />
              Visual
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm border rounded hover:bg-gray-50">
            <Play className="w-4 h-4" />
            Preview
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700">
            <Cloud className="w-4 h-4" />
            Deploy
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {activeTab === 'code' ? (
          <>
            {/* File Explorer */}
            <div className="w-64 bg-white border-r overflow-y-auto">
              <div className="p-3 border-b bg-gray-50">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <FolderTree className="w-4 h-4" />
                  Files
                </div>
              </div>
              <div className="p-2">
                {files.map((file) => (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left px-3 py-2 rounded text-sm hover:bg-gray-100 ${
                      selectedFile?.path === file.path ? 'bg-primary-50 text-primary-600' : ''
                    }`}
                  >
                    {file.path}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="flex-1">
              {selectedFile ? (
                <CodeEditor
                  file={selectedFile}
                  onSave={handleSave}
                  onAiModify={handleAiModify}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Select a file to start editing</p>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <Canvas />
        )}
      </div>
    </div>
  );
}
