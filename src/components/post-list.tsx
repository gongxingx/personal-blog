"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

interface PostListProps {
  posts: Post[];
}

function chipClass(active: boolean) {
  return [
    "rounded-full border px-3 py-1 text-sm transition-colors",
    active
      ? "border-foreground bg-foreground text-background"
      : "border-border text-muted hover:border-muted hover:text-foreground",
  ].join(" ");
}

export default function PostList({ posts }: PostListProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => set.add(tag)));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchTag = activeTag === null || post.tags.includes(activeTag);
      const matchQuery =
        q === "" ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchTag && matchQuery;
    });
  }, [posts, query, activeTag]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索文章标题或摘要…"
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTag(null)}
            className={chipClass(activeTag === null)}
          >
            全部
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={chipClass(activeTag === tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted">
          没有找到匹配的文章，试试换个关键词或标签。
        </p>
      ) : (
        <ol className="mt-8 divide-y divide-border">
          {filtered.map((post) => (
            <li key={post.slug}>
              <Link href={`/posts/${post.slug}`} className="group block py-8">
                <time className="text-sm text-muted">{formatDate(post.date)}</time>
                <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-2 text-muted">{post.excerpt}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted">
                  <span>{post.readingMinutes} 分钟阅读</span>
                  {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}