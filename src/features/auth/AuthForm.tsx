import { useState } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Card, CardBody, Button, Input } from '@/components/ui';

export function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp, signIn } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        await signUp(email, password);
        showToast('success', 'Account created successfully');
      } else {
        await signIn(email, password);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Authentication failed';
      showToast('error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Card>
        <CardBody className="pt-8 pb-8 px-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zid-lavender-500 to-zid-lavender-600 flex items-center justify-center shadow-lg shadow-zid-lavender-500/25">
              <span className="text-white font-bold text-2xl">Z</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center text-slate-900 mb-1">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-center text-slate-500 text-sm mb-8">
            {isSignUp ? 'Get started with your Zid app' : 'Sign in to continue'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              autoComplete="email"
            />

            <Input
              id="password"
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Min. 6 characters"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
            />

            <Button
              type="submit"
              loading={loading}
              className="w-full"
              size="lg"
            >
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-zid-lavender-600 hover:text-zid-lavender-700 text-sm font-medium transition-colors"
              >
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
            </div>
          </form>
        </CardBody>
      </Card>
    </AuthLayout>
  );
}
