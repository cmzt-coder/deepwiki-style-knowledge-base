"use client";

import { useState, useRef, useEffect } from "react";
import { knowledgeEntries, searchEntries, KnowledgeEntry } from "@/lib/data";

interface SearchInputProps {
  onSearch?: (results: KnowledgeEntry[]) => void;
  large?: boolean;
}

export function SearchInput({ onSearch, large = false }: SearchInputProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.trim()) {
      const results = searchEntries(query);
      onSearch?.(results);
    } else {
      onSearch?.(knowledgeEntries.slice(0, 6));
    }
  }, [query, onSearch]);

  return (
    <div
      className={`relative flex items-center gap-3 rounded-full border bg-white px-4 py-3 transition-all ${
        isFocused
          ? "border-accent-purple shadow-lg shadow-accent-purple/20"
          : "border-border hover:border-foreground-muted"
      } ${large ? "w-full max-w-xl" : "w-full max-w-md"}`}
    >
      <svg
        className="h-5 w-5 text-foreground-muted"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Search your knowledge base..."
        className="flex-1 bg-transparent text-foreground outline-none placeholder:text-foreground-muted"
      />
      {query && (
        <button
          onClick={() => setQuery("")}
          className="rounded-full p-1 hover:bg-zinc-100 transition-colors"
        >
          <svg
            className="h-4 w-4 text-foreground-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
      <div className="hidden items-center gap-1 rounded bg-zinc-100 px-2 py-1 text-xs text-foreground-muted sm:flex">
        <kbd>⌘</kbd>
        <kbd>K</kbd>
      </div>
    </div>
  );
}
