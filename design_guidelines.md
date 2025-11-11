# Design Guidelines: AI Web Automation Service

## Design Approach
**System:** Linear-inspired technical interface
**Rationale:** Developer tool requiring clarity, data density, and efficient workflow visualization. Linear's design system excels at presenting complex technical information with exceptional readability.

## Core Design Principles
1. **Technical Clarity:** Every element serves function over decoration
2. **Information Hierarchy:** Clear visual priority for workflow steps and API responses
3. **Efficient Density:** Maximum information with minimal cognitive load
4. **Professional Credibility:** Clean, modern aesthetic that builds trust with technical users

## Typography
- **Primary Font:** Inter (via Google Fonts)
- **Monospace:** JetBrains Mono for code/API responses
- **Hierarchy:**
  - Page titles: text-2xl to text-3xl, font-semibold
  - Section headers: text-lg, font-medium
  - Body text: text-base, font-normal
  - Code/technical: text-sm, font-mono
  - Captions: text-xs, text-gray-600

## Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16
- Component padding: p-4 to p-8
- Section spacing: gap-8 to gap-12
- Card spacing: p-6
- List items: py-3

**Grid System:**
- Main layout: Two-column split (sidebar + main content)
- Sidebar: w-64 fixed, navigation and quick actions
- Content area: flex-1, max-w-6xl centered
- Workflow display: Single column for clarity
- API testing: Two-panel split (request/response)

## Component Library

### Navigation
- **Top Bar:** Fixed header with logo, search, user menu
- **Sidebar:** Collapsible navigation with sections for API Docs, Workflow History, Settings
- Clean icons from Heroicons (outline style)

### API Interface Panel
- **Request Section:**
  - Input field for task questions (text-lg)
  - Submit button (prominent, primary action)
  - Recent queries dropdown
  
- **Response Section:**
  - Status indicator (success/processing/error)
  - JSON code viewer with syntax highlighting
  - Download/copy actions

### Workflow Display Components
- **Screenshot Sequence Viewer:**
  - Numbered step cards (1, 2, 3...)
  - Large screenshot thumbnails (aspect-ratio maintained)
  - Step description text below each image
  - Hover to zoom/expand functionality
  - Timeline connector between steps

- **Screenshot Card Structure:**
  - Border with subtle shadow
  - Rounded corners (rounded-lg)
  - Step number badge (top-left overlay)
  - Description in p-4 footer
  - Metadata (timestamp, URL if available)

### Data Display
- **Code Blocks:** Dark background (bg-gray-900), syntax highlighting, copy button
- **Tables:** Clean borders, alternating row backgrounds for readability
- **Status Tags:** Pill-shaped, semantic colors (green=success, yellow=processing, red=error)

### Forms & Inputs
- **Text Inputs:** Border on all sides, focus ring, clear labels above
- **Buttons:**
  - Primary: Solid fill, medium weight
  - Secondary: Outline style
  - Icon buttons: Square, subtle hover state
- **All form elements:** Consistent height (h-10 to h-12)

### Cards & Containers
- White backgrounds with subtle border
- Rounded corners (rounded-lg)
- Padding: p-6 for content areas
- Drop shadow: shadow-sm (minimal)

## Page Layouts

### Main Dashboard
- Full-height layout
- Left sidebar (navigation)
- Main content area:
  - Hero section: Task input interface (NOT an image hero - this is a tool)
  - Recent workflows grid (2-3 columns on desktop)
  - Quick stats/metrics cards

### Workflow Detail View
- Breadcrumb navigation
- Workflow metadata header
- Vertical timeline of screenshot steps
- Each step: Screenshot + description + metadata
- Actions: Download all, share, regenerate

### API Documentation
- Two-column: navigation TOC (left) + content (right)
- Code examples in dark blocks
- Interactive API testing interface
- Clear endpoint documentation

## Animations
**Minimal and purposeful only:**
- Loading states: Subtle spinner
- Step transitions: Smooth fade-in for new screenshots
- Hover states: Gentle elevation changes
- NO decorative animations

## Images
**No hero images.** This is a technical tool, not a marketing site.

**Images present:**
- Screenshot displays (core functionality)
- Placeholder states for empty workflows
- Optional: Small icon/logo illustrations in empty states

## Critical Constraints
- Mobile-responsive but desktop-optimized (technical users work on larger screens)
- Fast loading: Lazy load screenshots in long workflows
- Accessible: ARIA labels, keyboard navigation for all interactive elements
- Professional throughout: No playful elements, maintain technical credibility