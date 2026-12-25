import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listUsers = async (params: TListUsersQuery): Promise<TPaginatedUsers> => {
  const { data } = await apiAxiosInstance.get<TPaginatedUsers>('/users', { params });

  return data;
};

export const getUser = async (id: string): Promise<TUserDetail> => {
  const { data } = await apiAxiosInstance.get<TUserDetail>(`/users/${id}`);

  return data;
};

export const createUser = async (payload: TCreateUserPayload): Promise<TUserDetail> => {
  const { data } = await apiAxiosInstance.post<TUserDetail>('/users', payload);

  return data;
};

export const updateUser = async (id: string, payload: TUpdateUserPayload): Promise<TUserDetail> => {
  const { data } = await apiAxiosInstance.patch<TUserDetail>(`/users/${id}`, payload);

  return data;
};

const usersService = { listUsers, getUser, createUser, updateUser };

export default usersService;
