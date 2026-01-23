'use client'

import { CanvaDesign } from '@/types/canva.types'
import Link from 'next/link'

interface CanvaDesignGridProps {
  designs: CanvaDesign[]
}

export function CanvaDesignGrid({ designs }: CanvaDesignGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {designs.map((design) => (
        <Link
          key={design.id}
          href={`/canva/editor/${design.id}`}
          className="group"
        >
          <div className="relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all border border-slate-200 hover:border-blue-400">
            {/* Design Thumbnail */}
            <div className="aspect-video bg-slate-100 relative overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm font-medium text-slate-500">
                    Thumbnail
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {design.width}x{design.height}px
                  </p>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button className="bg-white text-slate-900 px-4 py-2 rounded-lg font-medium text-sm hover:bg-slate-100">
                  Open
                </button>
              </div>
            </div>

            {/* Design Info */}
            <div className="p-4 bg-white">
              <h3 className="font-semibold text-slate-900 line-clamp-1">
                {design.name}
              </h3>
              <p className="text-sm text-slate-600 line-clamp-2 mt-1">
                {design.description}
              </p>

              {/* Metadata */}
              <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                <span>
                  {design.updatedAt
                    ? new Date(design.updatedAt).toLocaleDateString()
                    : 'No date'}
                </span>
                <span className="bg-slate-100 px-2 py-1 rounded">
                  {design.type}
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
