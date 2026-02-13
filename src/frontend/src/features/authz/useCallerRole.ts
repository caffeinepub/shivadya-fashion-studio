import { useQuery } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import { UserRole } from '../../backend';

export function useCallerRole() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserRole>({
    queryKey: ['callerRole'],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
  });

  const role = query.data || UserRole.guest;

  return {
    role,
    isAdmin: role === UserRole.admin,
    isUser: role === UserRole.user,
    isGuest: role === UserRole.guest,
    isLoading: actorFetching || query.isLoading,
  };
}
