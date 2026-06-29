'use client';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { authClient } from '@/lib/auth-client';
import { FaGoogle, FaEnvelope, FaLock, FaUtensils } from 'react-icons/fa';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, login, loading: authLoading } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const redirectPath = searchParams.get('redirect') || '/';

  
  useEffect(() => {
    if (user) {
      router.push(redirectPath);
    }
  }, [user, redirectPath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      
      router.push(redirectPath);
    } catch (err) {
      console.error("Login failure:", err);
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      
      await authClient.signIn.social({
        provider: 'google',
        callbackURL: `${window.location.origin}/dashboard`
      });
    } catch (err) {
      console.error("Google Auth failure:", err);
      setError(err.message || 'Failed to authenticate with Google.');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="max-w-md w-full space-y-8 bg-card border border-border p-8 sm:p-10 rounded-2xl shadow-xl">
        <div className="text-center">
          <Link href="/" className="flex justify-center items-center gap-2 text-2xl font-extrabold text-primary mb-3">
            <FaUtensils className="h-6 w-6" />
            <span>Recipe<span className="text-foreground">Hub</span></span>
          </Link>
          <h2 className="text-2xl font-black text-foreground">Sign in to your account</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Or{' '}
            <Link href="/register" className="font-bold text-primary hover:text-primary/95 transition-colors">
              create a new account
            </Link>
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                />
                <FaEnvelope className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            {}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                />
                <FaLock className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || authLoading}
            className="w-full py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-bold rounded-xl shadow-md transition-all duration-200 active:scale-98"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <span className="relative z-10 px-3 bg-card text-xs font-bold text-muted-foreground uppercase tracking-wider">Or continue with</span>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 py-3 border border-border bg-card text-foreground hover:bg-secondary rounded-xl text-sm font-bold shadow-sm transition-all duration-200 active:scale-98"
        >
          <FaGoogle className="text-red-500 h-4 w-4" />
          <span>Google Accounts</span>
        </button>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[50vh] py-20 flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-sm font-semibold text-muted-foreground">Loading login...</span>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
