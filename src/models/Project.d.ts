type TProjectDetail = import('./api').ProjectDetailDto;
type TPaginatedProjects = import('./api').PaginatedProjectsDto;
type TCreateProjectPayload = import('./api').CreateProjectDto;
type TUpdateProjectPayload = import('./api').UpdateProjectDto;

type TProjectStatus = TProjectDetail['status'];
type TServiceType = TProjectDetail['serviceType'];

type TListProjectsQuery = {
  page?: number;
  pageSize?: number;
  status?: TProjectStatus;
  serviceType?: TServiceType;
  clientId?: string;
  search?: string;
};
