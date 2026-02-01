export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginError {
  email?: string;
  password?: string;
  general?: string;
}

export interface LoginState {
  isLoading: boolean;
  error: LoginError | null;
  isSuccess: boolean;
}
