# Knowledge Base

A personal knowledge base web application inspired by DeepWiki's clean, minimalist design.

![Knowledge Base Preview](preview-home.png)

## ✨ Features

- **AI-Powered Search** - Search through your knowledge entries in real-time
- **Markdown Support** - Write content in Markdown with syntax highlighting
- **AI Chat Interface** - Ask questions about each document
- **Category Organization** - Browse knowledge by categories
- **DeepWiki-Inspired Design** - Clean, warm white theme with dark accent cards

## 🎨 Design System

| Element | Value |
|---------|-------|
| Background | `rgb(248, 247, 246)` warm white |
| Text | `rgb(51, 51, 51)` dark gray |
| Code Background | `#242424` |
| Accent Purple | `#a855f7` |
| Accent Blue | `#6096ff` |
| Font | Geist (Next.js) |

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + OKLCH colors
- **Markdown**: react-markdown + Prism.js
- **Fonts**: Geist (via next/font/google)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx           # Home - search & featured cards
│   ├── categories/        # Browse by category
│   └── entry/[id]/        # Document detail + AI chat
├── components/
│   ├── SearchInput.tsx    # Search bar component
│   └── KnowledgeCard.tsx  # Entry card component
└── lib/
    └── data.ts            # Sample knowledge entries
```

## 📝 Adding Content

Edit `src/lib/data.ts` to add or modify knowledge entries:

```typescript
{
  id: "my-doc",
  title: "My Document",
  description: "Description of the document",
  category: "tutorial",  // tutorial | reference | guide | notes
  content: `# Markdown content here...`,
  lastUpdated: "2024-03-15",
  tags: ["tag1", "tag2"]
}
```

## 🌐 Deployment

Builds successfully on Vercel and Cloudflare Pages:

```bash
npm run build
```

## 📄 License

MIT
