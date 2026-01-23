'use client'

import Link from 'next/link'
import { Button } from '@workspace/ui/components/button'

export function CanvaHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <Link href="/canva" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg">
              <span className="text-white font-bold text-sm">CV</span>
            </div>
            <span className="font-bold text-slate-900 hidden sm:inline">
              Canva Studio
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/canva"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Designs
            </Link>
            <Link
              href="/canva/templates"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Templates
            </Link>
            <Link
              href="/canva/brand-kit"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Brand Kit
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Help
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              + Create
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
