import { type ReactNode } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LogIn } from 'lucide-react';

interface RequireAuthProps {
  children: ReactNode;
  message?: string;
}

export default function RequireAuth({ children, message }: RequireAuthProps) {
  const { identity, login, isLoggingIn } = useInternetIdentity();

  if (!identity) {
    return (
      <Alert className="max-w-md mx-auto mt-8">
        <LogIn className="h-4 w-4" />
        <AlertTitle>Sign in required</AlertTitle>
        <AlertDescription className="mt-2 space-y-3">
          <p>{message || 'Please sign in to continue.'}</p>
          <Button onClick={login} disabled={isLoggingIn} size="sm">
            {isLoggingIn ? 'Signing in...' : 'Sign In'}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return <>{children}</>;
}
