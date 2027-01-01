type TLoginResponse = import('./api').AuthResponseDto;
type TRefreshResponse = Pick<TLoginResponse, 'accessToken' | 'refreshToken'>;
type TLoginPayload = {
  email: string;
  password: string;
};

type TAuthState = {
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  user: TUser | null;
  client: TClientSummary | null;
  isProfileLoaded: boolean;
  isLoading: boolean;
  error: string | null;
  success: boolean;
};

type TLoginPayload = {
  email: string;
  password: string;
};

type TMagicLinkRequestPayload = { email: string };
type TMagicLinkRequestResponse = { message: string };
