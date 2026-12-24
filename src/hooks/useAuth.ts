import { useAppSelector } from '../redux/store';

export const useAuth = () => {
  const { user, client, isAuthenticated, isProfileLoaded } = useAppSelector((state) => state.auth.login);

  return {
    user,
    client,
    isAuthenticated,
    isProfileLoaded,
    isAgency: user?.level === 'AGENCY',
    isClient: user?.level === 'CLIENT',
    isEndUser: user?.level === 'END_USER',
    clientSlug: client?.slug ?? null
  };
};
