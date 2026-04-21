import { Menu } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { AppSidebar } from './AppSidebar';
import { Button } from '@/components/ui/Button';

export function AppLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page-shell">
      <div className="content-wrap py-4 sm:py-6">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="hidden lg:block">
            <AppSidebar />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between lg:hidden">
              <h1 className="text-xl font-semibold">ReflectAI</h1>
              <Button variant="outline" onClick={() => setOpen((current) => !current)}>
                <Menu className="h-4 w-4" />
                Menu
              </Button>
            </div>

            {open ? (
              <div className="lg:hidden">
                <AppSidebar />
              </div>
            ) : null}

            <main className="space-y-6">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
