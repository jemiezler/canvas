'use client'

import { CanvaTemplate } from '@/types/canva.types'
import { Button } from '@workspace/ui/components/button'
import Image from 'next/image'
import { useState } from 'react'

interface CanvaTemplateSelectorProps {
  onTemplateSelect: (templateId: string) => void
  selectedTemplate: string | null
  onCreateClick: () => void
}

const CANVA_TEMPLATES: CanvaTemplate[] = [
  {
    id: 'vonix-cover',
    name: 'VONIX Report Cover',
    description: 'Professional cover page for internship reports',
    thumbnail: '/templates/vonix-cover.png',
    category: 'report',
    width: 1920,
    height: 1080,
    previewUrl: '#',
  },
  {
    id: 'vonix-content',
    name: 'Report Content Page',
    description: 'Multi-purpose content page layout',
    thumbnail: '/templates/vonix-content.png',
    category: 'report',
    width: 1920,
    height: 1080,
    previewUrl: '#',
  },
  {
    id: 'vonix-metrics',
    name: 'Metrics Dashboard',
    description: 'Data visualization and metrics display',
    thumbnail: '/templates/vonix-metrics.png',
    category: 'report',
    width: 1920,
    height: 1080,
    previewUrl: '#',
  },
  {
    id: 'vonix-timeline',
    name: 'Timeline & Milestones',
    description: 'Project timeline and milestone tracker',
    thumbnail: '/templates/vonix-timeline.png',
    category: 'report',
    width: 1920,
    height: 1080,
    previewUrl: '#',
  },
]

export function CanvaTemplateSelector({
  onTemplateSelect,
  selectedTemplate,
  onCreateClick,
}: CanvaTemplateSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CANVA_TEMPLATES.map((template) => (
          <div
            key={template.id}
            onClick={() => onTemplateSelect(template.id)}
            className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
              selectedTemplate === template.id
                ? 'border-blue-600 shadow-lg ring-2 ring-blue-500 ring-offset-2'
                : 'border-slate-200 hover:border-blue-400 shadow-md hover:shadow-lg'
            }`}
          >
            {/* Template Thumbnail */}
            <div className="aspect-video bg-slate-100 relative overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    {template.name.split(' ')[0]}
                  </div>
                  <p className="text-xs text-slate-500">
                    {template.width}x{template.height}px
                  </p>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Button
                  size="sm"
                  className="bg-white text-slate-900 hover:bg-slate-100"
                >
                  Preview
                </Button>
              </div>

              {/* Selected Badge */}
              {selectedTemplate === template.id && (
                <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Selected
                </div>
              )}
            </div>

            {/* Template Info */}
            <div className="p-3 bg-white">
              <h3 className="font-semibold text-slate-900 text-sm line-clamp-1">
                {template.name}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                {template.description}
              </p>
              <div className="mt-2 inline-block bg-slate-100 px-2 py-1 rounded text-xs text-slate-600">
                {template.category}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Button */}
      {selectedTemplate && (
        <div className="flex justify-center pt-4">
          <Button
            size="lg"
            onClick={onCreateClick}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8"
          >
            Create Design from Template
          </Button>
        </div>
      )}
    </div>
  )
}
