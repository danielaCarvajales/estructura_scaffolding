export interface PaginatedResponse<T> {
  lastPage: number;
  totalRecords: number;
  currentPage: number;
  hasMorePages: boolean;
  data: T[];
}
