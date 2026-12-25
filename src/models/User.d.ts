type TUserLevel = import('@/enums/user').TUserLevel;
type TUserRole = import('@/enums/user').TUserRole;

type TUser = import('./api').UserDto;
type TProfileResponse = import('./api').ProfileDto;

type TUserDetail = import('./api').UserDetailDto;
type TPaginatedUsers = import('./api').PaginatedUsersDto;
type TCreateUserPayload = import('./api').CreateUserDto;
type TUpdateUserPayload = import('./api').UpdateUserDto;

type TUserLevelValue = TUserDetail['level'];
type TUserRoleValue = TUserDetail['role'];

type TListUsersQuery = {
  page?: number;
  pageSize?: number;
  level?: TUserLevelValue;
  role?: TUserRoleValue;
  clientId?: string;
  isActive?: boolean;
  search?: string;
};
