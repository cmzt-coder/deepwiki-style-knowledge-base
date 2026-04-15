import React from "react";
import Link from "next/link";
import { KnowledgeEntry, categories } from "@/lib/data";

interface KnowledgeCardProps {
  entry: KnowledgeEntry;
}

const categoryColors: Record<string, string> = {
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  green: "bg-green-500/10 text-green-400 border-green-500/30",
  orange: "bg-orange-500/10 text-orange-400 border-orange-500/30",
};

const categoryIcons: Record<string, React.ReactElement> = {
  book: (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  code: (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  compass: (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
    </svg>
  ),
  "file-text": (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
};

export function KnowledgeCard({ entry }: KnowledgeCardProps) {
  const category = categories.find((c) => c.id === entry.category);
  const colorClass = category ? categoryColors[category.color] || categoryColors.purple : categoryColors.purple;
  const icon = category ? categoryIcons[category.icon] || categoryIcons.book : categoryIcons.book;

  return (
    <Link href={`/entry/${entry.id}`} className="group block">
      <article className="relative flex h-full flex-col rounded-xl border border-card-border bg-card-bg p-6 transition-all duration-200 hover:border-accent-purple/50 hover:shadow-xl hover:shadow-accent-purple/10 hover:-translate-y-0.5">
        {/* Header with category badge */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${colorClass}`}
          >
            {icon}
            {category?.name || entry.category}
          </span>
          <span className="text-xs text-foreground-muted">
            {entry.lastUpdated}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-2 text-lg font-semibold text-white transition-colors group-hover:text-accent-purple">
          {entry.title}
        </h3>

        {/* Description */}
        <p className="mb-4 flex-1 text-sm leading-relaxed text-zinc-400">
          {entry.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {entry.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded bg-white/5 px-2 py-0.5 text-xs text-zinc-500"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hover indicator */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100">
          <svg
            className="h-5 w-5 text-accent-purple"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </article>
    </Link>
  );
}
