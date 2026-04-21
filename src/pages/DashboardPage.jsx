import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChartCard } from '@/components/ui/ChartCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { InsightCard } from '@/components/ui/InsightCard';
import { Loader } from '@/components/ui/Loader';
import { useJournal } from '@/hooks/useJournal';
import { biasFrequency, buildInsights, calculateStreak, getMostCommon, moodTrend } from '@/utils/analytics';
import { formatDate, formatRelative } from '@/utils/date';
import { moodColors } from '@/data/constants';

export function DashboardPage() {
  const { entries, loadingEntries } = useJournal();

  if (loadingEntries) return <Loader label="Loading your dashboard..." />;

  if (!entries.length) {
    return (
      <>
        <PageHeader
          eyebrow="Dashboard"
          title="Your reflective overview"
          description="Start with your first journal entry to unlock mood and bias insights."
        />
        <EmptyState
          title="No journal entries yet"
          description="Create your first entry to see analytics, recent reflections, and AI-generated insights."
          action={
            <Link to="/app/new-entry">
              <Button>Write first entry</Button>
            </Link>
          }
        />
      </>
    );
  }

  const topMood = getMostCommon(entries, (entry) => entry.mood);
  const biasData = biasFrequency(entries).slice(0, 5);
  const topBias = biasData[0]?.name || 'No strong pattern yet';
  const streak = calculateStreak(entries);
  const moodData = moodTrend(entries, 7);
  const insightCards = buildInsights(entries).slice(0, 2);
  const recentEntries = entries.slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title="Your reflective overview"
        description="Notice entry volume, emotional tone, and recurring thought patterns without losing the nuance of your writing."
        action={
          <Link to="/app/new-entry">
            <Button>New entry</Button>
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-slate-500">Total entries</p>
          <p className="mt-3 text-3xl font-semibold">{entries.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Most common mood</p>
          <p className="mt-3 text-3xl font-semibold">{topMood}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Most common bias</p>
          <p className="mt-3 text-3xl font-semibold">{topBias}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Current streak</p>
          <p className="mt-3 text-3xl font-semibold">{streak} days</p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {insightCards.map((text) => (
          <InsightCard key={text} text={text} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Bias frequency" description="Most commonly observed bias patterns across saved analyses.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={biasData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#5678f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Mood trend" description="Entry consistency and emotionally heavier days over the last week.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#435edf" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="anxious" stroke="#f97316" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Recent entries</h2>
            <p className="mt-1 text-sm text-slate-600">A quick look at your latest reflections and analyses.</p>
          </div>
          <Link to="/app/history" className="text-sm font-semibold text-brand-700">
            View all
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {recentEntries.map((entry) => (
            <Link key={entry.id} to={`/app/history/${entry.id}`}>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold">{entry.title}</h3>
                  <Badge className={moodColors[entry.mood] || ''}>{entry.mood}</Badge>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{entry.content}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{formatDate(entry.createdAt)}</span>
                  <span>{formatRelative(entry.createdAt)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
