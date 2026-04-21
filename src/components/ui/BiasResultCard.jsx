import { Badge } from './Badge';
import { Card } from './Card';

export function BiasResultCard({ bias }) {
  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold">{bias.name}</h4>
          <p className="mt-1 text-sm text-slate-600">{bias.description}</p>
        </div>
        <Badge className="bg-brand-100 text-brand-700">
          {Math.round((bias.confidence || 0) * 100)}% confidence
        </Badge>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Evidence</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{bias.evidence}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Reasoning</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{bias.reasoning}</p>
        </div>
      </div>
    </Card>
  );
}
