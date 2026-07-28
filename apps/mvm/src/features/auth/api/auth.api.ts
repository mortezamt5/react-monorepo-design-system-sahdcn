import axios from 'axios';

import type { LoginRequest, LoginResponse, RefreshTokenResponse, User } from '../types/auth.types';
import { serverService } from '../services/server.service';
const api = axios.create({
  baseURL: serverService.getBaseUrl(),
  withCredentials: true,
});

export const authApi = {
  login(payload: LoginRequest) {
    return api.post<LoginResponse>('/auth/login', payload);
  },

  refresh() {
    return api.post<RefreshTokenResponse>('/auth/refresh');
  },

  logout() {
    return api.post('/auth/logout');
  },

  me() {
    return api.get<User>('/auth/me');
  },
};
