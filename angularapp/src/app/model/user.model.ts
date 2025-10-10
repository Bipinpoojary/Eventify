export interface User {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  passwordHash?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserLoginRequest {
  email: string;
  password: string;
}

