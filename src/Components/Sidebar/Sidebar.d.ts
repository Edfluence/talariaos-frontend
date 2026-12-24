import type { ReactNode } from 'react';

declare global {
  type TSidebarItem = {
    label: string;
    path: string;
    icon: ReactNode;
  };
}

export {};
