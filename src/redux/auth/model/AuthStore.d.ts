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
