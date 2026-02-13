import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function AccessDeniedPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <Alert variant="destructive">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription className="mt-2 space-y-4">
            <p>You don't have permission to access the admin panel.</p>
            <p className="text-sm">
              If you believe you should have access, please sign in with an authorized admin account.
            </p>
            <Link to="/catalogue">
              <Button variant="outline" size="sm" className="mt-2">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Catalogue
              </Button>
            </Link>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
