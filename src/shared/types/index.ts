export interface ApiError {
  status: number;
  message: string;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

export type Theme = 'light' | 'dark';