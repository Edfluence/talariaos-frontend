/**
 * Holds the current access/refresh tokens outside of Redux so the axios
 * interceptor can read them without importing the store (which would create
 * a circular dependency: store -> sagas -> services -> axios -> store).
 *
 * The store subscribes to state changes and keeps this in sync:
 *   store.subscribe(() => tokenProvider.setTokens(state.auth.login.accessToken, ...))
 *
 * Nothing else should call setTokens() directly — always go through Redux.
 */
class TokenProvider {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  setTokens(access: string | null, refresh: string | null): void {
    this.accessToken = access;
    this.refreshToken = refresh;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getRefreshToken(): string | null {
    return this.refreshToken;
  }

  clear(): void {
    this.accessToken = null;
    this.refreshToken = null;
  }
}

export const tokenProvider = new TokenProvider();
