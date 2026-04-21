import { LoaderCircle } from 'lucide-react';

export function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 text-slate-500">
      <LoaderCircle className="h-6 w-6 animate-spin text-brand-600" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
