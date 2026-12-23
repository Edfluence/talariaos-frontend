type RootState = import('./store').RootState;
type AppDispatch = import('./store').AppDispatch;

type TBaseReduxState<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  success: boolean;
};
