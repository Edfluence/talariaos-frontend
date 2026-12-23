type TUserLevel = import('@/enums/user').TUserLevel;
type TUserRole = import('@/enums/user').TUserRole;

type TUser = {
  id: string;
  email: string;
  level: TUserLevel;
  role: TUserRole;
  clientId: string | null;
};
