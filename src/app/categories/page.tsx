"use client";

import Link from "next/link";
import { categories, knowledgeEntries, getEntriesByCategory } from "@/lib/data";

export default function CategoriesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground-muted transition-colors hover:text-foreground"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </Link>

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

          <div className="w-20" />
        </div>
      </nav>

      {/* Page Header */}
      <section className="border-b border-border bg-white/50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground">
            Categories
          </h1>
          <p className="text-lg text-foreground-muted">
            Browse your knowledge base organized by topic
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="flex-1 px-4 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const entries = getEntriesByCategory(category.id);
            const colorClasses = {
              purple: {
                bg: "bg-purple-500/10",
                text: "text-purple-500",
                border: "border-purple-500/30",
                hover: "hover:border-purple-500/50 hover:shadow-purple-500/10",
              },
              blue: {
                bg: "bg-blue-500/10",
                text: "text-blue-500",
                border: "border-blue-500/30",
                hover: "hover:border-blue-500/50 hover:shadow-blue-500/10",
              },
              green: {
                bg: "bg-green-500/10",
                text: "text-green-500",
                border: "border-green-500/30",
                hover: "hover:border-green-500/50 hover:shadow-green-500/10",
              },
              orange: {
                bg: "bg-orange-500/10",
                text: "text-orange-500",
                border: "border-orange-500/30",
                hover: "hover:border-orange-500/50 hover:shadow-orange-500/10",
              },
            };
            const colors = colorClasses[category.color as keyof typeof colorClasses] || colorClasses.purple;

            return (
              <div
                key={category.id}
                id={category.id}
                className={`rounded-xl border ${colors.border} ${colors.hover} bg-white p-6 transition-all hover:shadow-lg`}
              >
                <div className={`mb-4 inline-flex ${colors.bg} ${colors.text} rounded-xl p-3`}>
                  {category.icon === "book" && (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  )}
                  {category.icon === "code" && (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  )}
                  {category.icon === "compass" && (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
                    </svg>
                  )}
                  {category.icon === "file-text" && (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  )}
                </div>
                <h2 className="mb-1 text-xl font-semibold text-foreground">
                  {category.name}
                </h2>
                <p className="mb-4 text-sm text-foreground-muted">
                  {category.entryCount} {category.entryCount === 1 ? "entry" : "entries"}
                </p>

                {entries.length > 0 ? (
                  <ul className="space-y-2">
                    {entries.slice(0, 3).map((entry) => (
                      <li key={entry.id}>
                        <Link
                          href={`/entry/${entry.id}`}
                          className="block text-sm text-foreground-muted transition-colors hover:text-accent-purple"
                        >
                          {entry.title}
                        </Link>
                      </li>
                    ))}
                    {entries.length > 3 && (
                      <li className="text-xs text-foreground-muted">
                        +{entries.length - 3} more
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="text-sm text-foreground-muted italic">No entries yet</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* All Entries Section */}
      <section className="border-t border-border bg-white/50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-semibold text-foreground">
            All Entries ({knowledgeEntries.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {knowledgeEntries.map((entry) => {
              const category = categories.find((c) => c.id === entry.category);
              return (
                <Link
                  key={entry.id}
                  href={`/entry/${entry.id}`}
                  className="group rounded-xl border border-border bg-white p-5 transition-all hover:border-accent-purple/50 hover:shadow-lg hover:shadow-accent-purple/5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${
                        category?.color === "purple"
                          ? "border-purple-500/30 bg-purple-500/10 text-purple-400"
                          : category?.color === "blue"
                            ? "border-blue-500/30 bg-blue-500/10 text-blue-400"
                            : category?.color === "green"
                              ? "border-green-500/30 bg-green-500/10 text-green-400"
                              : "border-orange-500/30 bg-orange-500/10 text-orange-400"
                      }`}
                    >
                      {category?.name}
                    </span>
                    <span className="text-xs text-foreground-muted">
                      {entry.lastUpdated}
                    </span>
                  </div>
                  <h3 className="mb-1 font-medium text-foreground group-hover:text-accent-purple">
                    {entry.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-foreground-muted">
                    {entry.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-foreground-muted">
            {knowledgeEntries.length} entries across {categories.length} categories
          </p>
        </div>
      </footer>
    </div>
  );
}
