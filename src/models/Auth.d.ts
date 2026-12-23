type TLoginResponse = import('./api').AuthResponseDto;
type TRefreshResponse = Pick<TLoginResponse, 'accessToken' | 'refreshToken'>;
type TLoginPayload = {
  email: string;
  password: string;
};
