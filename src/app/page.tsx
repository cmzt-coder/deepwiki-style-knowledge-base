"use client";

import { useState } from "react";
import Link from "next/link";
import { SearchInput } from "@/components/SearchInput";
import { KnowledgeCard } from "@/components/KnowledgeCard";
import { knowledgeEntries, categories, KnowledgeEntry } from "@/lib/data";

export default function Home() {
  const [displayedEntries, setDisplayedEntries] = useState<KnowledgeEntry[]>(
    knowledgeEntries.slice(0, 6)
  );

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-purple">
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <span className="font-semibold text-foreground">Knowledge Base</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/categories"
              className="text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              Categories
            </Link>
            <button className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/80">
              New Entry
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-24">
        <div className="mx-auto max-w-2xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm text-foreground-muted">
            <svg
              className="h-4 w-4 text-accent-purple"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            AI-Powered Knowledge Search
          </div>

          {/* Title */}
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground">
            Your personal knowledge base,{" "}
            <span className="text-accent-purple">intelligently organized</span>
          </h1>

          {/* Subtitle */}
          <p className="mb-12 text-lg text-foreground-muted">
            Search, explore, and chat with your documentation. Built with
            DeepWiki-inspired design.
          </p>

          {/* Search */}
          <SearchInput large onSearch={setDisplayedEntries} />
        </div>
      </section>

      {/* Featured Knowledge Cards */}
      <section className="border-t border-border bg-white/50 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                Featured Entries
              </h2>
              <p className="mt-1 text-foreground-muted">
                Browse your most recent knowledge entries
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent-purple transition-colors hover:text-accent-purple/80"
            >
              View all
              <svg
                className="h-4 w-4"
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
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedEntries.map((entry) => (
              <KnowledgeCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="border-t border-border px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-foreground">
              Browse by Category
            </h2>
            <p className="mt-1 text-foreground-muted">
              Explore knowledge organized by topic
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories#${category.id}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-white p-5 transition-all hover:border-accent-purple/50 hover:shadow-lg hover:shadow-accent-purple/5"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    category.color === "purple"
                      ? "bg-purple-500/10 text-purple-500"
                      : category.color === "blue"
                        ? "bg-blue-500/10 text-blue-500"
                        : category.color === "green"
                          ? "bg-green-500/10 text-green-500"
                          : "bg-orange-500/10 text-orange-500"
                  }`}
                >
                  {category.icon === "book" && (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  )}
                  {category.icon === "code" && (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  )}
                  {category.icon === "compass" && (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z"
                      />
                    </svg>
                  )}
                  {category.icon === "file-text" && (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-foreground group-hover:text-accent-purple">
                    {category.name}
                  </h3>
                  <p className="text-sm text-foreground-muted">
                    {category.entryCount} entries
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white/50 px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-accent-purple">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <span className="text-sm text-foreground-muted">
                Knowledge Base — Built with Next.js
              </span>
            </div>
            <p className="text-sm text-foreground-muted">
              DeepWiki-inspired design • {knowledgeEntries.length} entries indexed
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
