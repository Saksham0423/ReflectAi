import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="content-wrap flex min-h-screen items-center justify-center py-10">
        <Card className="w-full max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">404</p>
          <h1 className="mt-4 text-4xl font-semibold">This page slipped out of view.</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            The page you requested does not exist. Return to the landing page or continue to your dashboard.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/">
              <Button variant="outline">Landing page</Button>
            </Link>
            <Link to="/app/dashboard">
              <Button>Dashboard</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
