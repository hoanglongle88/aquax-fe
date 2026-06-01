export type ApiResponse<T> = {
  data: T;
  message: string;
};

export type ApiPageMeta = {
  page: number;
  take: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

export type ApiPaginatedResponse<T> = {
  data: T[];
  meta: ApiPageMeta;
  message: string;
};
