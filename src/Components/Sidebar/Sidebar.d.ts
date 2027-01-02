import type { ReactNode } from 'react';

declare global {
  type TSidebarItem = {
    label: string;
    path: string;
    icon: ReactNode;
  };

  type TSidebarProps = {
    isMobile?: boolean;
    mobileOpen?: boolean;
    onClose?: () => void;
  };
}

export {};
