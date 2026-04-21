import { Sparkles } from 'lucide-react';
import { Card } from './Card';

export function InsightCard({ text }) {
  return (
    <Card className="bg-gradient-to-br from-brand-50 via-white to-lavender-50">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="text-sm leading-6 text-slate-700">{text}</p>
      </div>
    </Card>
  );
}
