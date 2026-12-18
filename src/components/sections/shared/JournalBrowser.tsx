"use client";

import { useState } from "react";
import { JournalList } from "@/components/sections/shared/JournalList";
import { FilterBar } from "@/components/ui/FilterBar";
import type { JournalPost } from "@/content/types";

export function JournalBrowser({ posts }: { posts: JournalPost[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(posts.map((post) => post.category))];
  const shown = category === "All" ? posts : posts.filter((post) => post.category === category);

  return (
    <section aria-label="Articles" className="container pb-[clamp(96px,14vw,200px)]">
      <FilterBar label="Filter articles by category" options={categories} value={category} onChange={setCategory} />
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "article" : "articles"} shown
      </p>
      <div className="mt-12">
        <JournalList posts={shown} headingLevel="h2" />
      </div>
    </section>
  );
}
