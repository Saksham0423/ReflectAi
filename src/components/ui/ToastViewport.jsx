import { useToast } from '@/hooks/useToast';
import { cn } from '@/utils/cn';

export function ToastViewport() {
  const { toasts } = useToast();

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] space-y-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto w-[320px] rounded-2xl border bg-white p-4 shadow-soft',
            toast.variant === 'error' && 'border-red-200 bg-red-50',
            toast.variant === 'success' && 'border-emerald-200 bg-emerald-50',
          )}
        >
          <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
          {toast.description ? (
            <p className="mt-1 text-sm text-slate-600">{toast.description}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
