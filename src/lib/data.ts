export interface KnowledgeEntry {
  id: string;
  title: string;
  description: string;
  category: string;
  content: string;
  lastUpdated: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  entryCount: number;
}

export const categories: Category[] = [
  { id: "tutorial", name: "Tutorial", icon: "book", color: "purple", entryCount: 2 },
  { id: "reference", name: "Reference", icon: "code", color: "blue", entryCount: 1 },
  { id: "guide", name: "Guide", icon: "compass", color: "green", entryCount: 1 },
  { id: "notes", name: "Notes", icon: "file-text", color: "orange", entryCount: 0 },
];

export const knowledgeEntries: KnowledgeEntry[] = [
  {
    id: "getting-started-nextjs-15",
    title: "Getting Started with Next.js 15",
    description: "Learn the fundamentals of Next.js 15, including the App Router, Server Components, and new features.",
    category: "tutorial",
    lastUpdated: "2024-03-15",
    tags: ["Next.js", "React", "App Router"],
    content: `# Getting Started with Next.js 15

Next.js 15 introduces significant improvements to the framework, focusing on developer experience and performance. This tutorial covers the essential concepts you need to get started.

## What's New in Next.js 15

- **React 19 Support**: Full integration with React 19 features
- **Improved App Router**: Enhanced navigation and caching
- **Turbopack**: Faster builds and dev server
- **Stable Forms**: Built-in form handling

## Creating Your First Project

To create a new Next.js 15 project, run:

\`\`\`bash
npx create-next-app@latest my-app --typescript --tailwind --app
\`\`\`

This creates a project with:
- TypeScript configured
- Tailwind CSS set up
- App Router enabled

## App Router Basics

The App Router uses a file-based routing system. Each folder represents a route:

\`\`\`
app/
├── page.tsx          # Home page (/)
├── about/
│   └── page.tsx      # About page (/about)
└── blog/
    └── [slug]/
        └── page.tsx  # Dynamic blog posts (/blog/:slug)
\`\`\`

## Server Components

By default, components in the App Router are Server Components. They run on the server and can:

- Access databases directly
- Use file system operations
- Keep sensitive data on the server
- Send less JavaScript to the client

\`\`\`tsx
async function getPosts() {
  const res = await fetch('https://api.example.com/posts');
  return res.json();
}

export default async function Blog() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
    </main>
  );
}
\`\`\`

## Client Components

Use the \`"use client"\` directive for interactive components:

\`\`\`tsx
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
\`\`\`

## Styling with Tailwind CSS

Next.js 15 works seamlessly with Tailwind CSS v4:

\`\`\`tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <h1 className="text-3xl font-bold">
        Welcome to Next.js 15
      </h1>
    </main>
  );
}
\`\`\`

## Next Steps

1. Explore the \`app\` directory structure
2. Learn about layouts and templates
3. Understand data fetching patterns
4. Build your first API route

> **Tip**: Use the \`--turbopack\` flag with \`next dev\` for faster development.
`
  },
  {
    id: "typescript-best-practices",
    title: "TypeScript Best Practices",
    description: "Essential TypeScript patterns and practices for building robust applications.",
    category: "reference",
    lastUpdated: "2024-03-10",
    tags: ["TypeScript", "JavaScript", "Types"],
    content: `# TypeScript Best Practices

This reference covers essential TypeScript patterns for building maintainable applications.

## Type Declaration

### Preferring \`interface\` over \`type\` for Object Types

\`\`\`typescript
// Preferred for object types
interface User {
  id: string;
  name: string;
  email: string;
}

// Use type for unions, intersections, or utility types
type Status = "pending" | "active" | "archived";
type UserWithRole = User & { role: string };
\`\`\`

### Using \`unknown\` over \`any\`

\`\`\`typescript
// Avoid - bypasses type checking
function processData(data: any) {
  return data.foo; // No error, unsafe
}

// Preferred - forces type checking
function processData(data: unknown) {
  if (typeof data === "object" && data !== null) {
    // Safe to access properties after narrowing
  }
}
\`\`\`

## Generics

### Constraining Generic Types

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: "1", name: "John", email: "john@example.com" };
const name = getProperty(user, "name"); // type: string
\`\`\`

### Generic Interfaces and Types

\`\`\`typescript
interface Repository<T> {
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  save(entity: T): Promise<T>;
  delete(id: string): Promise<void>;
}

interface User {
  id: string;
  name: string;
}

class UserRepository implements Repository<User> {
  async findById(id: string): Promise<User | null> {
    // Implementation
  }
}
\`\`\`

## Utility Types

TypeScript provides powerful utility types:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}

// Partial - all properties optional
type PartialUser = Partial<User>;

// Required - all properties required
type RequiredUser = Required<User>;

// Pick - select specific properties
type UserPreview = Pick<User, "id" | "name">;

// Omit - exclude specific properties
type UserWithoutEmail = Omit<User, "email">;

// Record - create object type with specific keys
type UserRoles = Record<string, "admin" | "user" | "guest">;
\`\`\`

## Error Handling

### Typed Error Handling

\`\`\`typescript
class ValidationError extends Error {
  constructor(
    message: string,
    public field: string
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateEmail(email: string): never {
  if (!email.includes("@")) {
    throw new ValidationError("Invalid email", "email");
  }
}
\`\`\`

## Module Augmentation

Extend third-party types safely:

\`\`\`typescript
// Extend Next.js Request type
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
      };
    }
  }
}
\`\`\`

> **Best Practice**: Enable \`strict\` mode in your \`tsconfig.json\` for maximum type safety.
`
  },
  {
    id: "tailwind-css-v4-guide",
    title: "Tailwind CSS v4 Guide",
    description: "Master Tailwind CSS v4 with the new OKLCH color system and improved performance.",
    category: "tutorial",
    lastUpdated: "2024-03-08",
    tags: ["Tailwind", "CSS", "Styling"],
    content: `# Tailwind CSS v4 Guide

Tailwind CSS v4 brings exciting new features including the OKLCH color system and improved performance.

## What's New in v4

- **OKLCH Colors**: Better color handling and gamut mapping
- **Improved Performance**: Faster builds with Rust-based engine
- **CSS-First Configuration**: Configure styles directly in CSS
- **Container Queries**: Built-in support

## Setting Up

Install Tailwind CSS v4 in your Next.js project:

\`\`\`bash
npm install tailwindcss @tailwindcss/postcss
\`\`\`

Configure \`postcss.config.js\`:

\`\`\`javascript
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
\`\`\`

Add to your CSS file:

\`\`\`css
@import "tailwindcss";
\`\`\`

## Using OKLCH Colors

Tailwind v4 uses OKLCH for better color representation:

\`\`\`css
@theme {
  --color-primary: oklch(70% 0.2 250);
  --color-secondary: oklch(60% 0.15 180);
}

/* Using in components */
.my-element {
  background-color: var(--color-primary);
  color: white;
}
\`\`\`

## Custom Theme Configuration

Configure your theme directly in CSS:

\`\`\`css
@theme {
  /* Typography */
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  /* Spacing */
  --spacing-18: 4.5rem;
  --spacing-88: 22rem;

  /* Colors */
  --color-brand: #a855f7;
  --color-brand-dark: #9333ea;
}
\`\`\`

## Container Queries

Build responsive components that adapt to their container:

\`\`\`html
<div className="@container">
  <div className="@lg:block hidden">
    <!-- Shown on large containers -->
  </div>
</div>
\`\`\`

## New Utilities

### Aspect Ratio

\`\`\`html
<div className="aspect-video bg-gray-200">
  <video src="..." />
</div>
\`\`\`

### Color Mix

\`\`\`html
<div className="bg-red-500/50">
  <!-- Semi-transparent -->
</div>

<div className="bg-[color:oklch(70%_0.2_250_/_0.5)]">
  <!-- Explicit OKLCH with opacity -->
</div>
\`\`\`

## Best Practices

1. **Use CSS Variables**: Define design tokens in \`@theme\`
2. **Compose Classes**: Combine utility classes for complex styles
3. **Use \`@apply\` Sparingly**: Prefer inline utilities for specificity
4. **Leverage Container Queries**: Build component-first responsive designs

> **Note**: Tailwind v4 removes \`tailwind.config.js\` - all configuration happens in CSS.
`
  },
  {
    id: "understanding-app-router",
    title: "Understanding App Router",
    description: "Deep dive into Next.js App Router architecture, layouts, and data fetching.",
    category: "guide",
    lastUpdated: "2024-03-05",
    tags: ["Next.js", "App Router", "Architecture"],
    content: `# Understanding App Router

The App Router is the foundation of Next.js 13+ applications. This guide explains its architecture and best practices.

## Directory Structure

\`\`\`
app/
├── layout.tsx          # Root layout (wraps all pages)
├── template.tsx        # Per-page layout (re-mounts on navigation)
├── page.tsx            # Home page
├── loading.tsx         # Loading states
├── error.tsx           # Error boundaries
├── not-found.tsx       # 404 page
└── global-error.tsx    # Root error boundary
\`\`\`

## Layouts

### Root Layout

The root layout is required and wraps all pages:

\`\`\`tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
\`\`\`

### Nested Layouts

Layouts cascade - each folder can have its own layout:

\`\`\`
app/
├── layout.tsx          # Root: wraps entire app
├── dashboard/
│   ├── layout.tsx      # Dashboard: wraps /dashboard/*
│   ├── page.tsx        # /dashboard
│   └── settings/
│       └── page.tsx    # /dashboard/settings
\`\`\`

## Navigation

### Link Component

Use the \`Link\` component for client-side navigation:

\`\`\`tsx
import Link from "next/link";

export function Navigation() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog/first-post">First Post</Link>
    </nav>
  );
}
\`\`\`

### useRouter

For programmatic navigation:

\`\`\`tsx
"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button onClick={() => router.push("/login")}>
      Logout
    </button>
  );
}
\`\`\`

## Data Fetching

### Server Components

Fetch data directly in Server Components:

\`\`\`tsx
async function getUser(id: string) {
  const res = await fetch(\`/api/users/\${id}\`);
  return res.json();
}

export default async function UserProfile({
  params,
}: {
  params: { id: string };
}) {
  const user = await getUser(params.id);
  return <h1>{user.name}</h1>;
}
\`\`\`

### Parallel Data Fetching

Fetch multiple resources in parallel:

\`\`\`tsx
export default async function Page() {
  const [user, posts] = await Promise.all([
    getUser(),
    getPosts(),
  ]);

  return (
    <div>
      <UserCard user={user} />
      <PostList posts={posts} />
    </div>
  );
}
\`\`\`

## Loading and Error States

### Loading States

\`\`\`tsx
// app/loading.tsx
export default function Loading() {
  return <div>Loading...</div>;
}
\`\`\`

### Error Boundaries

\`\`\`tsx
// app/error.tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
\`\`\`

## Route Groups

Use parentheses for grouping without affecting URLs:

\`\`\`
app/
├── (marketing)/
│   ├── about/
│   │   └── page.tsx    # /about
│   └── contact/
│       └── page.tsx    # /contact
└── (app)/
    └── dashboard/
        └── page.tsx    # /dashboard
\`\`\`

> **Tip**: Route groups are useful for sharing layouts between related routes.
`
  }
];

export function getEntryById(id: string): KnowledgeEntry | undefined {
  return knowledgeEntries.find(entry => entry.id === id);
}

export function getEntriesByCategory(category: string): KnowledgeEntry[] {
  return knowledgeEntries.filter(entry => entry.category === category);
}

export function searchEntries(query: string): KnowledgeEntry[] {
  const lowerQuery = query.toLowerCase();
  return knowledgeEntries.filter(
    entry =>
      entry.title.toLowerCase().includes(lowerQuery) ||
      entry.description.toLowerCase().includes(lowerQuery) ||
      entry.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}
