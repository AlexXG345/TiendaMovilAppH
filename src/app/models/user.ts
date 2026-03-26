export interface User {
  id: number;
  email: string;
  name: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  token?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  lastName?: string;
  phone?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  message: string;
}