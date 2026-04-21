import { cn } from '@/utils/cn';

export function Card({ className, children }) {
  return <div className={cn('glass-panel p-5 sm:p-6', className)}>{children}</div>;
}
