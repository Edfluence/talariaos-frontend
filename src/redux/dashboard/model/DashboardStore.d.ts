type TDashboardFetchState = TBaseReduxState<TDashboard>;

type TAdminDashboardFetchState = TBaseReduxState<TAdminDashboard>;

type TDashboardReduxState = {
  fetch: TDashboardFetchState;
  adminFetch: TAdminDashboardFetchState;
};
