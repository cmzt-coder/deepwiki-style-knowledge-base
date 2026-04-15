"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { use } from "react";
import ReactMarkdown from "react-markdown";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import { getEntryById, categories, KnowledgeEntry } from "@/lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function EntryPage({ params }: PageProps) {
  const { id } = use(params);
  const entry = getEntryById(id);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const markdownRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (markdownRef.current) {
      Prism.highlightAllUnder(markdownRef.current);
    }
  }, [entry]);

  if (!entry) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-foreground">Entry not found</h1>
        <Link href="/" className="mt-4 text-accent-purple hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.id === entry.category);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsTyping(true);

    // Simulated AI response
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const responses = [
      `Based on the "${entry.title}" documentation, here's what I found:\n\nThe key concept here relates to how this technology handles data flow and processing. The main advantage is that it provides a clean, intuitive interface while maintaining high performance.`,
      `Great question! From the "${entry.title}" content, the important points are:\n\n1. The core principle involves understanding how components interact\n2. Best practices suggest starting with simple configurations\n3. Advanced features can be unlocked as you become more familiar\n\nWould you like me to elaborate on any specific aspect?`,
      `According to the documentation, this topic covers several important areas:\n\n- Implementation strategies\n- Common patterns and anti-patterns\n- Performance considerations\n- Testing approaches\n\nLet me know if you need more details on any of these!`,
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: randomResponse },
    ]);
    setIsTyping(false);
  };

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

          <div className="flex items-center gap-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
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
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Markdown Content */}
        <article className="flex-1 border-r border-border">
          <div className="mx-auto max-w-3xl px-6 py-12">
            {/* Header */}
            <header className="mb-12">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground">
                {entry.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-foreground-muted">
                <span>Last updated: {entry.lastUpdated}</span>
                <span>•</span>
                <div className="flex gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-zinc-100 px-2 py-0.5 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </header>

            {/* Markdown Body */}
            <div
              ref={markdownRef}
              className="markdown-content prose prose-zinc dark:prose-invert max-w-none"
            >
              <ReactMarkdown>{entry.content}</ReactMarkdown>
            </div>
          </div>
        </article>

        {/* AI Chat Sidebar */}
        <aside className="hidden w-96 flex-col border-l border-border bg-white lg:flex">
          {/* Chat Header */}
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-purple">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">AI Assistant</h3>
                <p className="text-xs text-foreground-muted">Ask about this doc</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-4 rounded-full bg-zinc-100 p-4">
                  <svg
                    className="h-8 w-8 text-foreground-muted"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-foreground-muted">
                  Ask questions about<br />this document
                </p>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-4 ${
                  msg.role === "user" ? "ml-auto" : "mr-auto"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === "user"
                      ? "ml-auto bg-accent-purple text-white"
                      : "bg-zinc-100 text-foreground"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="mr-auto">
                <div className="max-w-[85%] rounded-2xl bg-zinc-100 px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Ask about this document..."
                className="flex-1 rounded-full border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-purple"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-purple text-white transition-colors hover:bg-accent-purple/90 disabled:cursor-not-allowed disabled:opacity-50"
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
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Chat FAB */}
      <Link
        href={`/entry/${id}/chat`}
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent-purple shadow-lg shadow-accent-purple/30 lg:hidden"
      >
        <svg
          className="h-6 w-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </Link>
    </div>
  );
}
