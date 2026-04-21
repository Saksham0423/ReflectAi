import { AlertTriangle } from 'lucide-react';
import { Card } from './Card';

export function ErrorState({ title = 'Something went wrong', description, action }) {
  return (
    <Card className="border-red-100 bg-red-50/80">
      <div className="flex items-start gap-4">
        <AlertTriangle className="mt-0.5 h-5 w-5 text-red-500" />
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-red-900">{title}</h3>
          <p className="text-sm text-red-700">{description}</p>
          {action}
        </div>
      </div>
    </Card>
  );
}
