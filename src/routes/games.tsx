import { createFileRoute } from "@tanstack/react-router";

import { EmptyState, PageHeader, SectionHeading } from "@/components/ui-bits";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/games")({
  head: () =>
    pageHead(
      "Knowledge Quest — Prehistoric Edu Explorer",
      "Practice prehistoric science with quizzes, creature clues, fossils, and timelines.",
    ),
  component: GamesPage,
});

const MODES = [
  { emoji: "🧠", title: "Knowledge quiz", detail: "Multiple-choice questions" },
  { emoji: "⚖️", title: "True or false", detail: "Check each scientific claim" },
  { emoji: "🦖", title: "Who am I?", detail: "Identify a creature from clues" },
  { emoji: "🦴", title: "Fossil ID", detail: "Match evidence to fossil types" },
  { emoji: "⏳", title: "Timeline challenge", detail: "Put events in deep-time order" },
  { emoji: "🧩", title: "Creature matching", detail: "Find the matching pairs" },
  { emoji: "🌟", title: "Daily trivia", detail: "A fresh set of questions each day" },
];

function GamesPage() {
  return (
    <div>
      <PageHeader title="Knowledge Quest" subtitle="Seven ways to explore what you know" />
      <SectionHeading emoji="🎮" title="Choose a challenge" />
      <div className="space-y-2 px-4">
        {MODES.map((mode) => (
          <div
            key={mode.title}
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
          >
            <span className="text-2xl" aria-hidden="true">{mode.emoji}</span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display font-bold text-foreground">{mode.title}</h2>
              <p className="text-sm text-muted-foreground">{mode.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <EmptyState
        emoji="🛠️"
        title="Game rounds are still being finished"
        body="Your saved learning progress is ready. Playable challenges, scoring, and quiz history need more build work."
      />
    </div>
  );
}