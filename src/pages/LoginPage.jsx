import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';

export function LoginPage() {
  const { login } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(values);
      pushToast({ title: 'Welcome back', description: 'Your dashboard is ready.', variant: 'success' });
      navigate(location.state?.from?.pathname || '/app/dashboard', { replace: true });
    } catch (submitError) {
      setError(submitError.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-shell">
      <div className="content-wrap flex min-h-screen items-center justify-center py-10">
        <Card className="w-full max-w-lg">
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-semibold">Login to ReflectAI</h1>
              <p className="text-sm text-slate-600">Continue your reflective journaling workspace.</p>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <Input
                label="Email"
                type="email"
                value={values.email}
                onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
              />
              <Input
                label="Password"
                type="password"
                value={values.password}
                onChange={(event) => setValues((current) => ({ ...current, password: event.target.value }))}
              />
              {error ? <p className="text-sm text-red-600">{error}</p> : null}
              <Button type="submit" className="w-full" loading={loading}>
                Login
              </Button>
            </form>
            <p className="text-center text-sm text-slate-600">
              New here?{' '}
              <Link to="/signup" className="font-semibold text-brand-700">
                Create an account
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
