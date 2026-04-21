import { useState } from 'react';
import { User } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { updateDisplayName } from '@/services/authService';

export function SettingsPage() {
  const { user, logout, refreshUser } = useAuth();
  const { pushToast } = useToast();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [loading, setLoading] = useState(false);

  async function handleUpdateName() {
    setLoading(true);
    try {
      await updateDisplayName(displayName);
      refreshUser();
      pushToast({
        title: 'Profile updated',
        description: 'Your display name was updated locally in Firebase Auth.',
        variant: 'success',
      });
    } catch (error) {
      pushToast({
        title: 'Update failed',
        description: error.message || 'Unable to update your display name.',
        variant: 'error',
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await logout();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Workspace settings"
        description="Review your profile information and update small personal preferences for the app experience."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">{user?.displayName || 'ReflectAI user'}</h2>
              <p className="text-sm text-slate-600">{user?.email}</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <Input
              label="Display name"
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
            />
            <Button loading={loading} onClick={handleUpdateName}>
              Update display name
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Preferences</h2>
          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-600">
            Theme switching can be added later. The current build uses a calm, minimal palette designed to support reflective writing and readable analytics.
          </div>
          <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm leading-7 text-brand-900">
            ReflectAI is a journaling and reframing tool. It should not be presented as a therapy app or diagnostic system.
          </div>
          <Button variant="outline" className="mt-6" onClick={handleLogout}>
            Logout
          </Button>
        </Card>
      </div>
    </div>
  );
}
