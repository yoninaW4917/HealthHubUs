"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { PostMeta } from "@/lib/blog";

type Item = PostMeta & { coverNode: ReactNode; dateLabel: string };

/** Search + topic filter over the article list. Covers are rendered on the server and passed in. */
export function BlogExplorer({ posts, categories }: { posts: Item[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string>("All");
  const q = useDeferredValue(query.trim().toLowerCase());

  const results = useMemo(
    () =>
      posts.filter((p) => {
        if (topic !== "All" && p.category !== topic) return false;
        if (!q) return true;
        return [p.title, p.description, p.author, p.category].join(" ").toLowerCase().includes(q);
      }),
    [posts, q, topic],
  );

  return (
    <div>
      <div className="border-line flex flex-col gap-5 border-b pb-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => {
            const active = topic === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(c)}
                className={`font-display rounded-full px-4 py-2 text-sm transition-colors ${
                  active
                    ? "bg-ink text-white"
                    : "text-slate hover:text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] hover:shadow-[inset_0_0_0_1px_var(--ink)]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <div className="relative w-full md:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            size={18}
            aria-hidden="true"
            className="text-slate pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            autoComplete="off"
            className="text-ink placeholder:text-slate/80 h-12 w-full rounded-full bg-white pr-11 pl-11 text-[0.95rem] shadow-[inset_0_0_0_1px_var(--line-strong)] focus:shadow-[inset_0_0_0_1.5px_var(--teal)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-slate hover:bg-mint hover:text-ink absolute top-1/2 right-3 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"} shown
      </p>

      {results.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-xl">No articles match “{query}”.</p>
          <button
            type="button"
            className="link-arrow text-teal mt-4"
            onClick={() => {
              setQuery("");
              setTopic("All");
            }}
          >
            <span className="link-underline">Clear filters</span>
          </button>
        </div>
      ) : (
        <ul>
          {results.map((p) => (
            <li key={p.slug} className="border-line border-b">
              <article className="group relative grid gap-5 py-9 md:grid-cols-12 md:gap-8">
                <div className="font-display text-slate text-sm md:col-span-2">
                  <time dateTime={p.date}>{p.dateLabel}</time>
                  <p className="text-teal mt-1">{p.category}</p>
                </div>
                <div className="md:col-span-7">
                  <h2 className="text-[clamp(1.35rem,1.1rem+0.9vw,1.85rem)] leading-tight font-medium">
                    <Link href={`/blog/${p.slug}/`} className="after:absolute after:inset-0">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                        {p.title}
                      </span>
                    </Link>
                  </h2>
                  <p className="text-slate mt-3 line-clamp-2 max-w-2xl">{p.description}</p>
                  <p className="font-display text-slate mt-4 flex items-center gap-2.5 text-[0.8rem]">
                    <span className="text-ink">{p.author}</span>
                    <span aria-hidden="true" className="bg-line-strong h-1 w-1 rounded-full" />
                    {p.readingMinutes} min read
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="ml-1 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </p>
                </div>
                <div className="hidden aspect-[4/3] overflow-hidden rounded-[var(--radius)] md:col-span-3 md:block">
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                    {p.coverNode}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
