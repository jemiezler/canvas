/**
 * Custom hooks for Canva editor functionality
 */

import { useCallback, useEffect, useState } from 'react'
import { CanvaDesign, CanvaElement } from '@/types/canva.types'

/**
 * Hook for managing canvas state
 */
export function useCanvasState(initialDesign?: CanvaDesign) {
  const [design, setDesign] = useState<CanvaDesign | null>(initialDesign || null)
  const [selectedElement, setSelectedElement] = useState<CanvaElement | null>(
    null
  )
  const [isDirty, setIsDirty] = useState(false)

  const updateDesign = useCallback((updates: Partial<CanvaDesign>) => {
    setDesign((prev) => (prev ? { ...prev, ...updates } : null))
    setIsDirty(true)
  }, [])

  const updateElement = useCallback((elementId: string, updates: Partial<CanvaElement>) => {
    // @ts-ignore
    setDesign((prev) => {
      if (!prev) return null
      // Update element in content
      return {
        ...prev,
        content: prev.content?.map((el) =>
          el.id === elementId ? { ...el, ...updates } : el
        ),
      }
    })
    setIsDirty(true)
  }, [])

  const addElement = useCallback((element: CanvaElement) => {
    // @ts-ignore
    setDesign((prev) => {
      if (!prev) return null
      return {
        ...prev,
        content: [...(prev.content || []), element],
      }
    })
    setIsDirty(true)
  }, [])

  const removeElement = useCallback((elementId: string) => {
    setDesign((prev) => {
      if (!prev) return null
      return {
        ...prev,
        content: prev.content?.filter((el) => el.id !== elementId),
      }
    })
    setIsDirty(true)
  }, [])

  return {
    design,
    selectedElement,
    setSelectedElement,
    updateDesign,
    updateElement,
    addElement,
    removeElement,
    isDirty,
    setIsDirty,
  }
}

/**
 * Hook for handling canvas zoom and pan
 */
export function useCanvasView() {
  const [zoom, setZoom] = useState(100)
  const [panX, setPanX] = useState(0)
  const [panY, setPanY] = useState(0)

  const zoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 10, 200))
  }, [])

  const zoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 10, 50))
  }, [])

  const resetZoom = useCallback(() => {
    setZoom(100)
    setPanX(0)
    setPanY(0)
  }, [])

  const pan = useCallback((dx: number, dy: number) => {
    setPanX((prev) => prev + dx)
    setPanY((prev) => prev + dy)
  }, [])

  return {
    zoom,
    panX,
    panY,
    zoomIn,
    zoomOut,
    resetZoom,
    pan,
  }
}

/**
 * Hook for handling keyboard shortcuts
 */
export function useCanvasKeyboard(callbacks: Record<string, () => void>) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      const ctrl = event.ctrlKey || event.metaKey
      const shift = event.shiftKey

      // Save (Ctrl+S)
      if (ctrl && key === 's') {
        event.preventDefault()
        callbacks['save']?.()
      }

      // Undo (Ctrl+Z)
      if (ctrl && key === 'z' && !shift) {
        event.preventDefault()
        callbacks['undo']?.()
      }

      // Redo (Ctrl+Shift+Z or Ctrl+Y)
      if ((ctrl && shift && key === 'z') || (ctrl && key === 'y')) {
        event.preventDefault()
        callbacks['redo']?.()
      }

      // Delete (Delete or Backspace)
      if (key === 'delete' || key === 'backspace') {
        event.preventDefault()
        callbacks['delete']?.()
      }

      // Copy (Ctrl+C)
      if (ctrl && key === 'c') {
        event.preventDefault()
        callbacks['copy']?.()
      }

      // Paste (Ctrl+V)
      if (ctrl && key === 'v') {
        event.preventDefault()
        callbacks['paste']?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [callbacks])
}

/**
 * Hook for auto-saving designs
 */
export function useAutoSave(
  design: CanvaDesign | null,
  isDirty: boolean,
  onSave: () => Promise<void>,
  interval: number = 30000
) {
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    if (!isDirty || !design) return

    const timer = setTimeout(async () => {
      try {
        setIsSaving(true)
        await onSave()
        setLastSaved(new Date())
      } catch (error) {
        console.error('Auto-save failed:', error)
      } finally {
        setIsSaving(false)
      }
    }, interval)

    return () => clearTimeout(timer)
  }, [isDirty, design, onSave, interval])

  return { isSaving, lastSaved }
}

/**
 * Hook for managing export options
 */
export function useCanvasExport() {
  const [isExporting, setIsExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)

  const export_design = useCallback(
    async (design: CanvaDesign, format: 'pdf' | 'png' | 'jpg' | 'svg') => {
      try {
        setIsExporting(true)
        setExportProgress(0)

        // Simulate export process
        for (let i = 0; i < 100; i += 20) {
          await new Promise((resolve) => setTimeout(resolve, 100))
          setExportProgress(i)
        }

        // Create download link
        const link = document.createElement('a')
        link.href = '#'
        link.download = `${design.name}.${format}`
        link.click()

        setExportProgress(100)
      } catch (error) {
        console.error('Export failed:', error)
        throw error
      } finally {
        setIsExporting(false)
      }
    },
    []
  )

  return { export_design, isExporting, exportProgress }
}
