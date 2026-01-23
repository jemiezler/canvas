/**
 * Canva-specific types and interfaces
 */

export interface CanvaTemplate {
  id: string
  name: string
  description: string
  category: 'report' | 'presentation' | 'social' | 'print' | 'internship'
  width: number
  height: number
  thumbnail?: string
  previewUrl?: string
  tags?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface CanvaDesign {
  id: string
  name: string
  description?: string
  type: 'report' | 'presentation' | 'custom'
  width: number
  height: number
  content?: CanvaContent[]
  templateId?: string
  brandKitId?: string
  createdAt: string
  updatedAt?: string
  thumbnail?: string
  exportFormat?: ExportFormat[]
}

export interface CanvaContent {
  id: string
  type: 'text' | 'shape' | 'image' | 'chart' | 'icon' | 'group'
  x: number
  y: number
  width: number
  height: number
  rotation?: number
  opacity?: number
  data: Record<string, any>
}

export interface CanvaElement {
  id: string
  type: 'text' | 'image' | 'shape' | 'group' | 'chart' | 'icon'
  position: {
    x: number
    y: number
  }
  size: {
    width: number
    height: number
  }
  properties: ElementProperties
}

export interface ElementProperties {
  fill?: string
  stroke?: string
  strokeWidth?: number
  opacity?: number
  rotation?: number
  blendMode?: string
  shadow?: ShadowProperties
}

export interface ShadowProperties {
  enabled: boolean
  offsetX: number
  offsetY: number
  blur: number
  spread: number
  color: string
  opacity: number
}

export interface CanvaBrandKit {
  id: string
  name: string
  colors: BrandColor[]
  fonts: BrandFont[]
  logos?: string[]
  patterns?: string[]
}

export interface BrandColor {
  id: string
  name: string
  hex: string
  rgb?: string
  hsb?: string
}

export interface BrandFont {
  id: string
  name: string
  family: string
  weights: string[]
  category: string
}

export type ExportFormat = 'pdf' | 'png' | 'jpg' | 'svg' | 'pptx' | 'psd'

export interface ExportOptions {
  format: ExportFormat
  quality?: number
  scale?: number
  width?: number
  height?: number
  transparent?: boolean
  includeBackground?: boolean
}

export interface CanvaProject {
  id: string
  name: string
  description?: string
  designs: CanvaDesign[]
  brandKit?: CanvaBrandKit
  createdAt: string
  updatedAt: string
  owner?: string
  collaborators?: string[]
}

export interface DesignPage {
  id: string
  name: string
  order: number
  width: number
  height: number
  backgroundColor?: string
  elements: CanvaElement[]
}

export interface CanvaUser {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'owner' | 'editor' | 'viewer'
  createdAt: string
}
