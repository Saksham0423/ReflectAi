import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';

export function SignupPage() {
  const { signup } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [values, setValues] = useState({ displayName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signup(values);
      pushToast({ title: 'Account created', description: 'Your reflective space is ready.', variant: 'success' });
      navigate('/app/dashboard', { replace: true });
    } catch (submitError) {
      setError(submitError.message || 'Unable to create account.');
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
              <h1 className="text-3xl font-semibold">Create your ReflectAI account</h1>
              <p className="text-sm text-slate-600">A reflective journaling workspace built with calm structure.</p>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <Input
                label="Display name"
                value={values.displayName}
                onChange={(event) => setValues((current) => ({ ...current, displayName: event.target.value }))}
              />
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
                Sign up
              </Button>
            </form>
            <p className="text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-brand-700">
                Login
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
