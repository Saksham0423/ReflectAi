import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Input } from '@/components/ui/Input';
import { Loader } from '@/components/ui/Loader';
import { Select } from '@/components/ui/Select';
import { moods, moodColors } from '@/data/constants';
import { useJournal } from '@/hooks/useJournal';
import { formatDate } from '@/utils/date';

export function JournalHistoryPage() {
  const { entries, loadingEntries, entryError } = useJournal();
  const [filters, setFilters] = useState({ query: '', mood: '', tag: '', date: '' });

  const tags = useMemo(
    () => [...new Set(entries.flatMap((entry) => entry.tags || []))].sort(),
    [entries],
  );

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const queryMatches =
        !filters.query ||
        entry.title.toLowerCase().includes(filters.query.toLowerCase()) ||
        entry.content.toLowerCase().includes(filters.query.toLowerCase());
      const moodMatches = !filters.mood || entry.mood === filters.mood;
      const tagMatches = !filters.tag || entry.tags?.includes(filters.tag);
      const dateMatches =
        !filters.date ||
        new Date(entry.createdAt?.toDate ? entry.createdAt.toDate() : entry.createdAt)
          .toISOString()
          .slice(0, 10) === filters.date;

      return queryMatches && moodMatches && tagMatches && dateMatches;
    });
  }, [entries, filters]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="History"
        title="Journal history"
        description="Search and filter past reflections by mood, tag, or date to revisit patterns in context."
        action={
          <Link to="/app/new-entry">
            <Button>New entry</Button>
          </Link>
        }
      />

      <Card>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-10 h-4 w-4 text-slate-400" />
            <Input
              label="Search"
              placeholder="Search title or content"
              className="pl-10"
              value={filters.query}
              onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
            />
          </div>
          <Select
            label="Mood"
            value={filters.mood}
            onChange={(event) => setFilters((current) => ({ ...current, mood: event.target.value }))}
            options={[
              { value: '', label: 'All moods' },
              ...moods.map((mood) => ({ value: mood, label: mood })),
            ]}
          />
          <Select
            label="Tag"
            value={filters.tag}
            onChange={(event) => setFilters((current) => ({ ...current, tag: event.target.value }))}
            options={[
              { value: '', label: 'All tags' },
              ...tags.map((tag) => ({ value: tag, label: tag })),
            ]}
          />
          <Input
            label="Date"
            type="date"
            value={filters.date}
            onChange={(event) => setFilters((current) => ({ ...current, date: event.target.value }))}
          />
        </div>
      </Card>

      {loadingEntries ? <Loader label="Loading journal history..." /> : null}
      {entryError ? <ErrorState description={entryError} /> : null}

      {!loadingEntries && !entryError && !filteredEntries.length ? (
        <EmptyState
          title="No matching entries"
          description="Try relaxing your filters or create a new entry to expand your journal history."
        />
      ) : null}

      <div className="grid gap-4">
        {filteredEntries.map((entry) => (
          <Link key={entry.id} to={`/app/history/${entry.id}`}>
            <Card className="transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold">{entry.title}</h3>
                    <Badge className={moodColors[entry.mood] || ''}>{entry.mood}</Badge>
                  </div>
                  <p className="line-clamp-2 text-sm leading-6 text-slate-600">{entry.content}</p>
                  <div className="flex flex-wrap gap-2">
                    {entry.tags?.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-500">
                  <p>{formatDate(entry.createdAt)}</p>
                  <p>{entry.analysis?.detectedBiases?.[0]?.name || 'No strong bias detected'}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
