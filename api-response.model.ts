export interface ApiResponse<T> {
  data?: T;
  message?: string;
  status?: string;
  error?: string;
}
