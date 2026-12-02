import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { PageHeader } from "@/components/ui-bits";
import { Input } from "@/components/ui/input";
import { GLOSSARY } from "@/data/glossary";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/glossary")({
  head: () =>
    pageHead(
      "Prehistoric Science Glossary — Prehistoric Edu Explorer",
      "Search 100 clear definitions for fossils, geological time, evolution, and prehistoric life.",
    ),
  component: GlossaryPage,
});

function GlossaryPage() {
  const [query, setQuery] = useState("");
  const terms = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return [...GLOSSARY]
      .sort((a, b) => a.term.localeCompare(b.term))
      .filter((entry) => !needle || `${entry.term} ${entry.definition}`.toLocaleLowerCase().includes(needle));
  }, [query]);

  return (
    <div>
      <PageHeader title="Field Glossary" subtitle={`${terms.length} of ${GLOSSARY.length} terms`} />
      <div className="sticky top-[105px] z-30 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
        <label className="sr-only" htmlFor="glossary-search">Search glossary</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a word or definition"
            className="pl-9"
          />
        </div>
      </div>
      <dl className="divide-y divide-border px-4 pb-6">
        {terms.map((entry) => (
          <div key={entry.term} className="py-4">
            <dt className="font-display font-bold text-foreground">{entry.term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.definition}</dd>
          </div>
        ))}
        {terms.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">No matching terms.</p>
        ) : null}
      </dl>
    </div>
  );
}