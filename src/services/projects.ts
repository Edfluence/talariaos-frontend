import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listProjects = async (params: TListProjectsQuery): Promise<TPaginatedProjects> => {
  const { data } = await apiAxiosInstance.get<TPaginatedProjects>('/projects', { params });

  return data;
};

export const getProject = async (id: string): Promise<TProjectDetail> => {
  const { data } = await apiAxiosInstance.get<TProjectDetail>(`/projects/${id}`);

  return data;
};

export const createProject = async (payload: TCreateProjectPayload): Promise<TProjectDetail> => {
  const { data } = await apiAxiosInstance.post<TProjectDetail>('/projects', payload);

  return data;
};

export const updateProject = async (id: string, payload: TUpdateProjectPayload): Promise<TProjectDetail> => {
  const { data } = await apiAxiosInstance.patch<TProjectDetail>(`/projects/${id}`, payload);

  return data;
};

const projectsService = { listProjects, getProject, createProject, updateProject };

export default projectsService;
