import type { ReactElement, ReactNode } from 'react';

import type { Store } from '@reduxjs/toolkit';
import { render, type RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, type MemoryRouterProps } from 'react-router';

import { setupStore } from './setupStore';

type TRenderWithProvidersOptions = {
  preloadedState?: Partial<RootState>;
  store?: Store<RootState>;
  route?: string;
  routerProps?: Omit<MemoryRouterProps, 'children'>;
} & Omit<RenderOptions, 'wrapper'>;

type TWrapperProps = {
  children: ReactNode;
};

function renderWithProviders(
  ui: ReactElement,
  {
    preloadedState,
    store = setupStore(preloadedState),
    route = '/',
    routerProps,
    ...renderOptions
  }: TRenderWithProvidersOptions = {}
) {
  function Wrapper({ children }: TWrapperProps) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]} {...routerProps}>
          {children}
        </MemoryRouter>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}

export { renderWithProviders, setupStore };
