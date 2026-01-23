# Canva Integration Module

## Overview

The Canva integration module provides a complete design editing and management system for creating professional reports, presentations, and marketing materials. It integrates with Canva's design templates and brand systems while providing a custom editor interface.

## Features

### 📋 Design Management
- **Template Library**: Pre-designed templates for VONIX reports, presentations, and custom designs
- **Design Grid**: Browse and manage all your designs in one place
- **Recent Designs**: Quick access to recently modified designs
- **Design Metadata**: Track creation date, last modified, and design properties

### 🎨 Editor
- **Canvas Editor**: Full-featured design canvas with zoom and pan capabilities
- **Tool Panel**: Text, shapes, images, charts, and icons tools
- **Properties Panel**: Edit element properties and styling
- **Layers Panel**: Organize and manage design elements
- **Real-time Preview**: See changes instantly on the canvas

### 🎯 Design Tokens
- **Color System**: Pre-defined brand colors from design system
- **Typography**: Standardized font families and sizes
- **Spacing**: Consistent spacing and layout guidelines
- **Brand Kit**: Centralized brand asset management

### 📤 Export & Sharing
- **Multiple Formats**: Export as PDF, PNG, JPG, SVG, or PowerPoint
- **Share Designs**: Generate shareable links for collaboration
- **Version Control**: Track design versions and changes
- **Batch Export**: Export multiple designs at once

## Project Structure

```
canva/
├── app/
│   ├── canva/
│   │   ├── page.tsx              # Main Canva dashboard
│   │   └── editor/
│   │       └── page.tsx           # Editor interface
│   └── ...
├── components/
│   ├── canva/
│   │   ├── CanvaHeader.tsx        # Navigation header
│   │   ├── CanvaTemplateSelector.tsx  # Template picker
│   │   ├── CanvaDesignGrid.tsx    # Design gallery
│   │   ├── CanvaEditor.tsx        # Main editor
│   │   └── ...
│   └── ...
├── hooks/
│   └── useCanva.ts                # Custom hooks
├── lib/
│   ├── canva.ts                   # API service
│   └── canva.routes.ts            # Route constants
├── types/
│   └── canva.types.ts             # TypeScript definitions
└── README.md
```

## Quick Start

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Basic Usage

#### 1. View Canva Dashboard

Navigate to `/canva` to see the main dashboard with templates and recent designs.

```tsx
// app/canva/page.tsx
import CanvaPage from '@/app/canva/page'

export default function Page() {
  return <CanvaPage />
}
```

#### 2. Open Editor

Click on a template or design to open the editor at `/canva/editor`.

```tsx
// app/canva/editor/page.tsx
import CanvaEditor from '@/components/canva/CanvaEditor'

export default function EditorPage() {
  return <CanvaEditor initialTemplate="vonix-cover" />
}
```

#### 3. Create a Design

```typescript
import { createCanvaDesign } from '@/lib/canva'

const newDesign = await createCanvaDesign({
  name: 'My Report',
  type: 'report',
  width: 1920,
  height: 1080,
})
```

## Key Components

### CanvaHeader
Navigation and action bar at the top of the page.

```tsx
<CanvaHeader />
```

### CanvaTemplateSelector
Browse and select design templates.

```tsx
<CanvaTemplateSelector 
  onTemplateSelect={(id) => console.log(id)}
  selectedTemplate={selectedTemplate}
  onCreateClick={handleCreate}
/>
```

### CanvaDesignGrid
Display designs in a responsive grid layout.

```tsx
<CanvaDesignGrid designs={designs} />
```

### CanvaEditor
Full-featured design editor interface.

```tsx
<CanvaEditor initialTemplate="vonix-cover" />
```

## Hooks

### useCanvasState
Manage canvas state including design, elements, and selection.

```tsx
const {
  design,
  selectedElement,
  updateDesign,
  addElement,
  isDirty,
} = useCanvasState()
```

### useCanvasView
Handle zoom and pan operations.

```tsx
const {
  zoom,
  panX,
  panY,
  zoomIn,
  zoomOut,
  resetZoom,
} = useCanvasView()
```

### useCanvasKeyboard
Register keyboard shortcuts.

```tsx
useCanvasKeyboard({
  save: () => handleSave(),
  undo: () => handleUndo(),
  delete: () => handleDelete(),
})
```

### useAutoSave
Automatically save designs at intervals.

```tsx
const { isSaving, lastSaved } = useAutoSave(
  design,
  isDirty,
  () => saveDesign()
)
```

### useCanvasExport
Export designs in multiple formats.

```tsx
const { export_design, isExporting } = useCanvasExport()

await export_design(design, 'pdf')
```

## API Service

### Design Operations

```typescript
import {
  getCanvaDesigns,
  getCanvaDesign,
  createCanvaDesign,
  updateCanvaDesign,
  deleteCanvaDesign,
  exportCanvaDesign,
} from '@/lib/canva'

// Fetch all designs
const designs = await getCanvaDesigns()

// Get single design
const design = await getCanvaDesign('design-id')

// Create new design
const newDesign = await createCanvaDesign({
  name: 'New Report',
  type: 'report',
  width: 1920,
  height: 1080,
})

// Update design
await updateCanvaDesign('design-id', {
  name: 'Updated Name',
})

// Delete design
await deleteCanvaDesign('design-id')

// Export design
const blob = await exportCanvaDesign('design-id', 'pdf')
```

### Template Operations

```typescript
import { getCanvaTemplates } from '@/lib/canva'

// Get all templates
const templates = await getCanvaTemplates()
```

## Type Definitions

### CanvaDesign

```typescript
interface CanvaDesign {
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
```

### CanvaTemplate

```typescript
interface CanvaTemplate {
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
```

## Routes

### Public Routes

- `/canva` - Main dashboard
- `/canva/templates` - Template browser
- `/canva/brand-kit` - Brand kit management
- `/canva/editor` - New design editor
- `/canva/editor/{id}` - Edit existing design

### API Routes

- `GET /api/canva/designs` - List designs
- `POST /api/canva/designs` - Create design
- `GET /api/canva/designs/{id}` - Get design
- `PUT /api/canva/designs/{id}` - Update design
- `DELETE /api/canva/designs/{id}` - Delete design
- `POST /api/canva/designs/{id}/export` - Export design
- `GET /api/canva/templates` - List templates

## Styling

The module uses Tailwind CSS for styling with a consistent design system:

- **Colors**: Blue (primary), Slate (neutral), Green (success), Red (error), Amber (warning)
- **Spacing**: 8px base unit with standard scale
- **Typography**: Responsive text sizes with consistent hierarchy
- **Shadows**: Multiple levels for depth and emphasis

## Performance Optimization

- Lazy loading of designs and templates
- Optimized image rendering with Next.js Image component
- Efficient state management with hooks
- Debounced canvas operations
- Auto-save with configurable intervals

## Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Focus indicators for keyboard users
- Screen reader friendly components

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Environment Variables

```env
# Canva API configuration
NEXT_PUBLIC_CANVA_API_URL=http://localhost:3000/api/canva

# Optional: Canva integration settings
CANVA_API_KEY=your_api_key
CANVA_API_SECRET=your_api_secret
```

## Development

### Running Locally

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

### File Conventions

- Components: PascalCase (e.g., `CanvaEditor.tsx`)
- Utilities: camelCase (e.g., `canva.ts`)
- Types: `.types.ts` suffix
- Hooks: `use` prefix (e.g., `useCanva.ts`)

## Contributing

1. Create feature branch from `main`
2. Make changes with clear commits
3. Update documentation
4. Submit pull request with description

## Future Enhancements

- [ ] Real-time collaborative editing
- [ ] AI-powered design suggestions
- [ ] Advanced animation support
- [ ] Template marketplace integration
- [ ] Advanced analytics and tracking
- [ ] Custom plugin system
- [ ] Asset management system
- [ ] Version control and rollback

## Support

For issues or questions:
1. Check existing documentation
2. Review code comments
3. Open an issue on GitHub
4. Contact the development team

## License

MIT License - See LICENSE file for details
