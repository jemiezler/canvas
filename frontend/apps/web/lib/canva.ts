/**
 * Canva API service
 * Handles communication with Canva API or mock data
 */

import { CanvaDesign, CanvaTemplate } from '@/types/canva.types'

const API_BASE_URL = process.env.NEXT_PUBLIC_CANVA_API_URL || '/api/canva'

/**
 * Fetch all Canva designs
 */
export async function getCanvaDesigns(): Promise<CanvaDesign[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/designs`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch designs: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching Canva designs:', error)
    // Return mock data for development
    return getMockDesigns()
  }
}

/**
 * Fetch a single design by ID
 */
export async function getCanvaDesign(id: string): Promise<CanvaDesign | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/designs/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      if (response.status === 404) return null
      throw new Error(`Failed to fetch design: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching Canva design:', error)
    return null
  }
}

/**
 * Create a new Canva design
 */
export async function createCanvaDesign(
  data: Omit<CanvaDesign, 'id' | 'createdAt'>
): Promise<CanvaDesign> {
  try {
    const response = await fetch(`${API_BASE_URL}/designs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`Failed to create design: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error creating Canva design:', error)
    throw error
  }
}

/**
 * Update a Canva design
 */
export async function updateCanvaDesign(
  id: string,
  data: Partial<CanvaDesign>
): Promise<CanvaDesign> {
  try {
    const response = await fetch(`${API_BASE_URL}/designs/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`Failed to update design: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error updating Canva design:', error)
    throw error
  }
}

/**
 * Delete a Canva design
 */
export async function deleteCanvaDesign(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/designs/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to delete design: ${response.status}`)
    }
  } catch (error) {
    console.error('Error deleting Canva design:', error)
    throw error
  }
}

/**
 * Export a design
 */
export async function exportCanvaDesign(
  id: string,
  format: 'pdf' | 'png' | 'jpg' | 'svg'
): Promise<Blob> {
  try {
    const response = await fetch(`${API_BASE_URL}/designs/${id}/export`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ format }),
    })

    if (!response.ok) {
      throw new Error(`Failed to export design: ${response.status}`)
    }

    return await response.blob()
  } catch (error) {
    console.error('Error exporting Canva design:', error)
    throw error
  }
}

/**
 * Fetch all available templates
 */
export async function getCanvaTemplates(): Promise<CanvaTemplate[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/templates`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch templates: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching Canva templates:', error)
    // Return mock templates for development
    return getMockTemplates()
  }
}

/**
 * Mock data for development
 */
function getMockDesigns(): CanvaDesign[] {
  return [
    {
      id: 'design-1',
      name: 'VONIX Q1 Report',
      description: 'First quarter internship report',
      type: 'report',
      width: 1920,
      height: 1080,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'design-2',
      name: 'HR Dashboard Mockup',
      description: 'Dashboard interface design',
      type: 'presentation',
      width: 1920,
      height: 1080,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'design-3',
      name: 'Internship Timeline',
      description: 'Visual timeline of internship milestones',
      type: 'custom',
      width: 1920,
      height: 1080,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]
}

function getMockTemplates(): CanvaTemplate[] {
  return [
    {
      id: 'vonix-cover',
      name: 'VONIX Report Cover',
      description: 'Professional cover page for internship reports',
      category: 'internship',
      width: 1920,
      height: 1080,
    },
    {
      id: 'vonix-content',
      name: 'Report Content Page',
      description: 'Multi-purpose content page layout',
      category: 'internship',
      width: 1920,
      height: 1080,
    },
    {
      id: 'vonix-metrics',
      name: 'Metrics Dashboard',
      description: 'Data visualization and metrics display',
      category: 'internship',
      width: 1920,
      height: 1080,
    },
    {
      id: 'vonix-timeline',
      name: 'Timeline & Milestones',
      description: 'Project timeline and milestone tracker',
      category: 'internship',
      width: 1920,
      height: 1080,
    },
  ]
}
