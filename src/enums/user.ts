export const userLevel = {
  AGENCY: 'AGENCY',
  CLIENT: 'CLIENT',
  END_USER: 'END_USER'
} as const;

export type TUserLevel = (typeof userLevel)[keyof typeof userLevel];

export const userRole = {
  ADMIN: 'ADMIN',
  CLIENT: 'CLIENT',
  STAFF: 'STAFF'
} as const;

export type TUserRole = (typeof userRole)[keyof typeof userRole];
