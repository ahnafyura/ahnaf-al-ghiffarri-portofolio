"use client";

import { useMemo, useState } from "react";
import { featuredIds, projects } from "@/content/projects";
import type { ProjectCategory } from "@/lib/types";
import { ProjectCard } from "@/components/ui/ProjectCard";

type Cat = "all" | ProjectCategory;
type Sort = "featured" | "az" | "category";

const cats: { id: Cat; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" },
  { id: "robotics", label: "Robotics and IoT" },
];

const topTags = (() => {
  const count = new Map<string, number>();
  for (const p of projects) for (const s of p.stack) count.set(s, (count.get(s) ?? 0) + 1);
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 16)
    .map(([t]) => t);
})();

/** Marketplace-style browser: search, category, stack tags, link filter and sorting. */
export function ProjectBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Cat>("all");
  const [tags, setTags] = useState<string[]>([]);
  const [linkedOnly, setLinkedOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (linkedOnly && !p.href) return false;
      if (tags.length && !tags.every((t) => p.stack.includes(t))) return false;
      if (!needle) return true;
      return [p.title, p.org ?? "", p.description, p.stack.join(" ")].join(" ").toLowerCase().includes(needle);
    });
    const rank = (id: string) => {
      const i = (featuredIds as readonly string[]).indexOf(id);
      return i === -1 ? 99 : i;
    };
    return [...list].sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "category") return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
      return rank(a.id) - rank(b.id);
    });
  }, [q, cat, tags, linkedOnly, sort]);

  const countFor = (c: Cat) => (c === "all" ? projects.length : projects.filter((p) => p.category === c).length);
  const dirty = q || cat !== "all" || tags.length || linkedOnly || sort !== "featured";
  const reset = () => {
    setQ("");
    setCat("all");
    setTags([]);
    setLinkedOnly(false);
    setSort("featured");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside aria-label="Filters" className="space-y-7 lg:sticky lg:top-24 lg:self-start">
        <div>
          <label htmlFor="q" className="eyebrow mb-2 block">
            Search
          </label>
          <input
            id="q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Name, client or stack"
            className="w-full rounded-full border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div>
          <p className="eyebrow mb-2">Category</p>
          <ul className="space-y-1">
            {cats.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={cat === c.id}
                  onClick={() => setCat(c.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                    cat === c.id ? "bg-ink text-paper" : "hover:bg-paper"
                  }`}
                >
                  {c.label}
                  <span className={`font-mono text-xs ${cat === c.id ? "text-paper/70" : "text-mute"}`}>{countFor(c.id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-2">Stack</p>
          <ul className="flex flex-wrap gap-1.5">
            {topTags.map((t) => {
              const on = tags.includes(t);
              return (
                <li key={t}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setTags((cur) => (on ? cur.filter((x) => x !== t) : [...cur, t]))}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      on ? "border-brand bg-brand text-white" : "border-line bg-paper hover:border-brand"
                    }`}
                  >
                    {t}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={linkedOnly}
            onChange={(e) => setLinkedOnly(e.target.checked)}
            className="h-4 w-4 accent-[#2563eb]"
          />
          Only projects with a public link
        </label>

        {dirty ? (
          <button type="button" onClick={reset} className="text-sm text-brand underline underline-offset-4">
            Reset filters
          </button>
        ) : null}
      </aside>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="font-mono text-sm text-mute">
            Showing {results.length} of {projects.length}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-mute">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-brand"
            >
              <option value="featured">Featured</option>
              <option value="az">Name A to Z</option>
              <option value="category">Category</option>
            </select>
          </label>
        </div>

        {results.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {results.map((p, i) => (
              <li key={p.id} className="pop-in" style={{ "--i": i % 9 } as React.CSSProperties}>
                <ProjectCard project={p} showCategory />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-3xl border border-dashed border-line bg-paper p-10 text-center">
            <p className="font-display text-3xl">Nothing matches.</p>
            <p className="mt-2 text-sm text-mute">Try a different keyword or clear a filter.</p>
            <button type="button" onClick={reset} className="btn-brand mt-6">
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
