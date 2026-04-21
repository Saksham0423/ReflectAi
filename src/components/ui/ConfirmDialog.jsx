import { Button } from './Button';
import { Card } from './Card';

export function ConfirmDialog({
  open,
  title,
  description,
  onCancel,
  onConfirm,
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4">
      <Card className="w-full max-w-md">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
            <Button variant="danger" loading={loading} onClick={onConfirm}>
              Confirm
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
