/**
 * Routes configuration for Canva module
 */

export const CANVA_ROUTES = {
  // Main pages
  HOME: '/canva',
  EDITOR: '/canva/editor',
  TEMPLATES: '/canva/templates',
  BRAND_KIT: '/canva/brand-kit',
  SETTINGS: '/canva/settings',

  // Design management
  DESIGN_DETAIL: (id: string) => `/canva/designs/${id}`,
  DESIGN_EDITOR: (id: string) => `/canva/editor/${id}`,
  DESIGN_EXPORT: (id: string) => `/canva/designs/${id}/export`,
  DESIGN_SHARE: (id: string) => `/canva/designs/${id}/share`,

  // Project management
  PROJECT_DETAIL: (id: string) => `/canva/projects/${id}`,
  PROJECT_SETTINGS: (id: string) => `/canva/projects/${id}/settings`,

  // Collaboration
  COLLAB_SHARE: (id: string) => `/canva/share/${id}`,
  COLLAB_FEEDBACK: (id: string) => `/canva/feedback/${id}`,
}

export const CANVA_API_ROUTES = {
  // Designs
  GET_DESIGNS: '/api/canva/designs',
  GET_DESIGN: (id: string) => `/api/canva/designs/${id}`,
  CREATE_DESIGN: '/api/canva/designs',
  UPDATE_DESIGN: (id: string) => `/api/canva/designs/${id}`,
  DELETE_DESIGN: (id: string) => `/api/canva/designs/${id}`,
  EXPORT_DESIGN: (id: string) => `/api/canva/designs/${id}/export`,
  DUPLICATE_DESIGN: (id: string) => `/api/canva/designs/${id}/duplicate`,

  // Templates
  GET_TEMPLATES: '/api/canva/templates',
  GET_TEMPLATE: (id: string) => `/api/canva/templates/${id}`,

  // Brand Kit
  GET_BRAND_KIT: '/api/canva/brand-kit',
  UPDATE_BRAND_KIT: '/api/canva/brand-kit',

  // Projects
  GET_PROJECTS: '/api/canva/projects',
  GET_PROJECT: (id: string) => `/api/canva/projects/${id}`,
  CREATE_PROJECT: '/api/canva/projects',
  UPDATE_PROJECT: (id: string) => `/api/canva/projects/${id}`,

  // Collaboration
  SHARE_DESIGN: (id: string) => `/api/canva/designs/${id}/share`,
  GET_SHARED_DESIGN: (token: string) => `/api/canva/shared/${token}`,
}
