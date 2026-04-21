import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/ui/Card';
import { ChartCard } from '@/components/ui/ChartCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { InsightCard } from '@/components/ui/InsightCard';
import { useJournal } from '@/hooks/useJournal';
import { biasByMood, biasFrequency, buildInsights, recurringTags } from '@/utils/analytics';

const pieColors = ['#5678f6', '#a273ff', '#14b8a6', '#f97316', '#ef4444', '#64748b'];

export function BiasInsightsPage() {
  const { entries } = useJournal();

  if (!entries.length) {
    return (
      <EmptyState
        title="No insight data yet"
        description="Save a few analyzed journal entries to unlock trend charts and bias insight cards."
      />
    );
  }

  const topBiases = biasFrequency(entries).slice(0, 6);
  const moodBias = biasByMood(entries).slice(0, 6);
  const topTags = recurringTags(entries);
  const plainInsights = buildInsights(entries);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bias Insights"
        title="Patterns across your reflections"
        description="These charts aggregate saved journal analyses to help you notice recurring patterns in a supportive, non-diagnostic way."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {plainInsights.map((text) => (
          <InsightCard key={text} text={text} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Bias frequency" description="Which reflective bias patterns appear most often in your saved entries.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topBiases} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#5678f6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Recurring tags" description="Themes that show up most often in your journal topics.">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={topTags} dataKey="count" nameKey="tag" innerRadius={60} outerRadius={90} paddingAngle={4}>
                {topTags.map((item, index) => (
                  <Cell key={item.tag} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Bias by mood" description="How moods and bias categories appear together across saved analyses.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={moodBias}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="mood" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="Catastrophizing" stackId="a" fill="#5678f6" />
            <Bar dataKey="Overgeneralization" stackId="a" fill="#a273ff" />
            <Bar dataKey="All-or-Nothing Thinking" stackId="a" fill="#14b8a6" />
            <Bar dataKey="Mind Reading" stackId="a" fill="#f97316" />
            <Bar dataKey="Emotional Reasoning" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <Card>
        <h2 className="text-xl font-semibold">Plain-language insights</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {plainInsights.map((text) => (
            <div key={text} className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
              {text}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
