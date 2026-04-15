# DeepWiki-Style Knowledge Base - Design Specification

## Project Overview
- **Project Name**: Knowledge Base
- **Type**: Personal knowledge management web application
- **Core Functionality**: Search, browse, and interact with knowledge entries via AI chat
- **Target Users**: Individual knowledge workers, developers, researchers

## Design Language

### Aesthetic Direction
Minimalist, search-first design inspired by DeepWiki's clean aesthetic. Emphasis on typography, whitespace, and subtle interactions.

### Color Palette
| Role | Hex/Value | Usage |
|------|-----------|-------|
| Background | `rgb(248, 247, 246)` | Page backgrounds |
| Text Primary | `rgb(51, 51, 51)` | Headings, body text |
| Text Secondary | `rgb(102, 102, 102)` | Muted text, descriptions |
| Border | `#e5e5e5` | Dividers, card borders |
| Code Background | `#242424` | Code blocks |
| Accent Purple | `#a855f7` | Interactive elements, highlights |
| Accent Blue | `#6096ff` | Links, secondary accents |

### Typography
- **Font Family**: Geist (Next.js optimized)
- **Headings**: Geist, weight 600-700
- **Body**: Geist, weight 400
- **Code**: Geist Mono

### Spatial System
- Container max-width: 1200px
- Card padding: 24px
- Section spacing: 64px
- Component gap: 16px

### Motion Philosophy
- Subtle hover transitions (150ms ease)
- Focus ring animations
- Card hover lift effect (transform + shadow)

## Layout & Structure

### Page Structure

#### Home Page
1. **Hero Section**
   - Large centered search input (500px width)
   - Subtle placeholder text: "Search your knowledge base..."
   - Search icon integration

2. **Featured Cards Section**
   - 3-column grid on desktop
   - Dark-themed repo cards with purple accent borders
   - Category tags, description, last updated

#### Knowledge Entry Page
1. **Header**
   - Back navigation
   - Title, category badge, last updated

2. **Content Area**
   - Markdown-rendered content
   - Code syntax highlighting
   - Table of contents sidebar

3. **AI Chat Interface**
   - Chat input at bottom
   - Message bubbles with AI responses
   - Loading states

#### Categories Page
1. **Category Grid**
   - Card per category
   - Icon, name, entry count
   - Hover effects

### Responsive Strategy
- Mobile: Single column, stacked layout
- Tablet: 2-column grids
- Desktop: 3-column grids, sidebar layouts

## Features & Interactions

### Search
- Real-time filtering of knowledge entries
- Keyboard shortcut (Cmd/Ctrl + K)
- Search by title, content, tags

### Knowledge Entry Cards
- **Default**: Dark background (#1a1a1a), subtle border
- **Hover**: Elevated shadow, purple border glow
- **Click**: Navigate to entry page

### AI Chat Interface
- Persistent chat panel on entry pages
- Simulated AI responses (placeholder)
- Message history scrollable
- Input with send button

### Markdown Rendering
- Headers, lists, links, images
- Code blocks with syntax highlighting
- Blockquotes with accent styling

## Component Inventory

### SearchInput
- States: default, focused, with-value
- Icon on left, clear button on right
- Focus ring in purple accent

### KnowledgeCard
- Dark theme background
- Title, category badge, description, date
- Hover: shadow lift, border accent

### CategoryBadge
- Small pill-shaped badge
- Background: purple/10%, text: purple
- Category icon + label

### CodeBlock
- Dark background (#242424)
- Purple accent for syntax
- Copy button on hover
- Language label

### ChatMessage
- User messages: right-aligned, purple bg
- AI messages: left-aligned, dark bg
- Timestamp below message

### ChatInput
- Textarea with send button
- Placeholder: "Ask about this document..."
- Send on Enter (Shift+Enter for newline)

## Technical Approach

### Framework
- Next.js 15 with App Router
- React 19
- TypeScript

### Styling
- Tailwind CSS v4
- OKLCH color system for future-proofing
- CSS custom properties for theme values

### Content
- Markdown files for knowledge entries
- Static generation for pages
- File-system based routing

### Dependencies
- `next`: 15.x
- `react`: 19.x
- `tailwindcss`: 4.x
- `@tailwindcss/typography`: for markdown
- `react-markdown`: markdown rendering
- `prismjs` or `shiki`: syntax highlighting
- `geist`: font package

### Deployment
- Cloudflare Pages
- Node.js runtime
- Static export possible

## Sample Content

### Knowledge Entries (4 docs)
1. **Getting Started with Next.js 15** - Tutorial, Next.js, 2024-03-15
2. **TypeScript Best Practices** - Reference, TypeScript, 2024-03-10
3. **Tailwind CSS v4 Guide** - Tutorial, CSS, 2024-03-08
4. **Understanding App Router** - Guide, Next.js, 2024-03-05

### Categories
1. Tutorial (purple icon)
2. Reference (blue icon)
3. Guide (green icon)
4. Notes (orange icon)
