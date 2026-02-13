import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../../features/profile/useCallerProfile';
import { Badge } from '@/components/ui/badge';
import { User } from 'lucide-react';

export default function LoggedInBadge() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading } = useGetCallerUserProfile();

  if (!identity || isLoading) return null;

  const displayName = userProfile?.name || identity.getPrincipal().toString().slice(0, 8) + '...';

  return (
    <Badge variant="secondary" className="gap-1.5 px-3 py-1">
      <User className="h-3.5 w-3.5" />
      {displayName}
    </Badge>
  );
}
