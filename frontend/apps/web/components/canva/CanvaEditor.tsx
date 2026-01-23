'use client'

import { useState } from 'react'
import { Button } from '@workspace/ui/components/button'

interface CanvaEditorProps {
  initialTemplate?: string | null
}

export function CanvaEditor({ initialTemplate }: CanvaEditorProps) {
  const [scale, setScale] = useState(100)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Simulate save
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Design saved')
    } finally {
      setIsSaving(false)
    }
  }

  const handleExport = async () => {
    try {
      // Simulate export
      console.log('Exporting design...')
    } catch (error) {
      console.error('Export failed:', error)
    }
  }

  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    switch (direction) {
      case 'in':
        setScale((prev) => Math.min(prev + 10, 200))
        break
      case 'out':
        setScale((prev) => Math.max(prev - 10, 50))
        break
      case 'reset':
        setScale(100)
        break
    }
  }

  return (
    <div className="flex flex-col h-screen bg-slate-900">
      {/* Editor Toolbar */}
      <div className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-white font-semibold">
            {initialTemplate ? `Design from ${initialTemplate}` : 'New Design'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Zoom Controls */}
          <div className="flex items-center gap-2 bg-slate-700 rounded px-3 py-2">
            <button
              onClick={() => handleZoom('out')}
              className="text-slate-300 hover:text-white p-1"
              title="Zoom out"
            >
              −
            </button>
            <span className="text-slate-300 text-sm w-12 text-center">
              {scale}%
            </span>
            <button
              onClick={() => handleZoom('in')}
              className="text-slate-300 hover:text-white p-1"
              title="Zoom in"
            >
              +
            </button>
            <div className="w-px h-4 bg-slate-600 mx-1"></div>
            <button
              onClick={() => handleZoom('reset')}
              className="text-slate-300 hover:text-white text-xs px-2 py-1"
            >
              Reset
            </button>
          </div>

          {/* Action Buttons */}
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-300 hover:text-white hover:bg-slate-700"
          >
            Share
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleExport}
            className="text-slate-300 hover:text-white hover:bg-slate-700"
          >
            Export
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Tools */}
        <div className="w-64 bg-slate-800 border-r border-slate-700 p-4 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm">Tools</h3>
              <div className="space-y-2">
                {['Text', 'Shapes', 'Images', 'Charts', 'Icons'].map((tool) => (
                  <button
                    key={tool}
                    className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 rounded transition-colors"
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3 text-sm">Design Tokens</h3>
              <div className="space-y-2">
                <div className="text-xs text-slate-400 mb-2">Colors</div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    '#007AFF',
                    '#5B21B6',
                    '#10B981',
                    '#EF4444',
                    '#F59E0B',
                    '#3B82F6',
                    '#1F2937',
                    '#E5E7EB',
                  ].map((color) => (
                    <div
                      key={color}
                      className="w-full aspect-square rounded border border-slate-600 cursor-pointer hover:border-white transition-colors"
                      style={{ backgroundColor: color }}
                      title={color}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3 text-sm">
                Typography
              </h3>
              <div className="space-y-2">
                {['H1 (36px)', 'H2 (28px)', 'Body (16px)', 'Small (12px)'].map(
                  (typo) => (
                    <button
                      key={typo}
                      className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 rounded transition-colors"
                    >
                      {typo}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 bg-slate-900 flex items-center justify-center p-8">
          <div
            className="bg-white rounded-lg shadow-2xl"
            style={{
              width: '1920px',
              height: '1080px',
              transform: `scale(${scale / 100})`,
              transformOrigin: 'center',
              border: '1px solid #e2e8f0',
            }}
          >
            {/* Canvas Placeholder */}
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-slate-400">
              <div className="text-6xl">🎨</div>
              <p className="text-lg font-medium">
                {initialTemplate ? 'Template Loaded' : 'Canvas Ready'}
              </p>
              <p className="text-sm text-slate-500">
                Drag elements here or use the tools on the left
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Properties */}
        <div className="w-64 bg-slate-800 border-l border-slate-700 p-4 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm">
                Element Properties
              </h3>
              <div className="text-slate-400 text-sm text-center py-8">
                Select an element to edit properties
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <h3 className="text-white font-semibold mb-3 text-sm">Layers</h3>
              <div className="text-slate-400 text-sm text-center py-8">
                No elements yet
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
