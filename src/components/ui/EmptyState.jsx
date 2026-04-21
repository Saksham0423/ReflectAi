import { Card } from './Card';

export function EmptyState({ title, description, action }) {
  return (
    <Card className="border-dashed text-center">
      <div className="mx-auto max-w-md space-y-3 py-8">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
        {action}
      </div>
    </Card>
  );
}
