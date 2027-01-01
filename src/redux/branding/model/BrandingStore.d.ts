type TBrandingFetchState = TBaseReduxState<TPublicClient> & {
  slug: string | null;
};

type TBrandingReduxState = {
  fetch: TBrandingFetchState;
};
