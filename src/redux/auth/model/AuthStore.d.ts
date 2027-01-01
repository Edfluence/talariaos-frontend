type TAuthState = Pick<TBaseReduxState<never>, 'isLoading' | 'error' | 'success'> & {
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  user: TUser | null;
};

type TLoginPayload = {
  email: string;
  password: string;
};

type TAuthMagicLinkState = {
  requestLoading: boolean;
  requestError: string | null;
  requestSuccess: boolean;
  consumeLoading: boolean;
  consumeError: string | null;
  consumeSuccess: boolean;
};

type TMagicLinkConsumePayload = { token: string };
