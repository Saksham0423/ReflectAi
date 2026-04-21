import { Card } from './Card';

export function ChartCard({ title, description, children }) {
  return (
    <Card>
      <div className="mb-5">
        <h3 className="text-lg font-semibold">{title}</h3>
        {description ? <p className="mt-1 text-sm text-slate-600">{description}</p> : null}
      </div>
      <div className="h-72 w-full">{children}</div>
    </Card>
  );
}
