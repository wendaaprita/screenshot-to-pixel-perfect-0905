import { createFileRoute, Link } from "@tanstack/react-router";

import { Card, EmptyState, PageHeader, SectionHeading } from "@/components/ui-bits";
import { ACHIEVEMENTS } from "@/data/achievements";
import { ALL_LESSONS } from "@/data/lessons";
import { CREATURES } from "@/data/creatures";
import { pageHead } from "@/lib/head";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/journal")({
  head: () =>
    pageHead(
      "My Journal — Prehistoric Edu Explorer",
      "Review your prehistoric learning progress, earned badges, saved lessons, favorites, and notes.",
    ),
  component: JournalPage,
});

function JournalPage() {
  const progress = useProgress();
  const completedBadges = new Set(progress.badges);
  const bookmarkedLessons = ALL_LESSONS.filter((lesson) =>
    progress.bookmarkedLessons.includes(lesson.id),
  );
  const favoriteCreatures = CREATURES.filter((creature) =>
    progress.favoriteCreatures.includes(creature.id),
  );

  return (
    <div>
      <PageHeader title="My Journal" subtitle="Your discoveries, saved on this device" />
      <div className="grid grid-cols-2 gap-3 px-4 pt-4">
        <Stat label="Explorer points" value={progress.points} />
        <Stat label="Lessons completed" value={progress.completedLessons.length} />
        <Stat label="Games played" value={progress.gamesPlayed} />
        <Stat label="Creatures explored" value={progress.viewedCreatures.length} />
      </div>

      <SectionHeading emoji="🏅" title="Achievements" action={<span className="text-sm text-muted-foreground">{completedBadges.size}/{ACHIEVEMENTS.length}</span>} />
      <div className="grid grid-cols-2 gap-2 px-4">
        {ACHIEVEMENTS.map((achievement) => {
          const earned = completedBadges.has(achievement.id);
          return (
            <Card key={achievement.id} className={earned ? "border-primary/40" : "opacity-65"}>
              <div className="text-2xl" aria-hidden="true">{achievement.emoji}</div>
              <h3 className="mt-1 font-display font-bold text-foreground">{achievement.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{achievement.description}</p>
              <p className="mt-2 text-xs font-medium text-primary">{earned ? "Earned" : `${achievement.points} points`}</p>
            </Card>
          );
        })}
      </div>

      <SectionHeading emoji="🔖" title="Bookmarked lessons" />
      <div className="space-y-2 px-4">
        {bookmarkedLessons.length ? bookmarkedLessons.map((lesson) => (
          <Link key={lesson.id} to="/lessons/$lessonId" params={{ lessonId: lesson.id }}>
            <Card className="flex items-center gap-3 transition-colors hover:border-primary/50">
              <span className="text-xl" aria-hidden="true">{lesson.emoji}</span>
              <span className="font-medium text-foreground">{lesson.title}</span>
            </Card>
          </Link>
        )) : <p className="px-1 text-sm text-muted-foreground">No lessons bookmarked yet.</p>}
      </div>

      <SectionHeading emoji="⭐" title="Favorite creatures" />
      <div className="space-y-2 px-4">
        {favoriteCreatures.length ? favoriteCreatures.map((creature) => (
          <Link key={creature.id} to="/creatures/$id" params={{ id: creature.id }}>
            <Card className="flex items-center gap-3 transition-colors hover:border-primary/50">
              <span className="text-xl" aria-hidden="true">{creature.emoji}</span>
              <span className="font-medium text-foreground">{creature.name}</span>
            </Card>
          </Link>
        )) : <p className="px-1 text-sm text-muted-foreground">No favorite creatures yet.</p>}
      </div>

      <SectionHeading emoji="📝" title="Field notes" />
      <div className="space-y-2 px-4 pb-6">
        {progress.notes.length ? progress.notes.map((note) => (
          <Card key={note.id}>
            <p className="whitespace-pre-wrap text-sm text-foreground">{note.text}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              {new Date(note.at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </p>
          </Card>
        )) : <EmptyState emoji="📓" title="Your notebook is empty" body="Notes you save while exploring will appear here." />}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <p className="font-display text-2xl font-bold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </Card>
  );
}