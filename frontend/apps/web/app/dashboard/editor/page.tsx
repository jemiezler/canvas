'use client'

import { useEffect, useState, Suspense } from 'react'
import { CanvaEditor } from '@/components/canva/CanvaEditor'
import { useSearchParams } from 'next/navigation'

function EditorContent() {
  const searchParams = useSearchParams()
  const templateId = searchParams.get('template') || undefined
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setIsReady(true)
  }, [])

  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading editor...</p>
        </div>
      </div>
    )
  }

  return <CanvaEditor initialTemplate={templateId} />
}

export default function CanvaEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Loading editor...</p>
          </div>
        </div>
      }
    >
      <EditorContent />
    </Suspense>
  )
}
