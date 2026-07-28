export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';

export interface User {
  id: string;
  username: string;
  fullName: string;
  roles: string[];
  permissions: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshTokenResponse {
  accessToken: string;
}

export interface AuthState {
  status: AuthStatus;
  user: User | null;
  accessToken: string | null;
  initialize: () => Promise<void>;
  login: (request: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
}
