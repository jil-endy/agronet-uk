export interface User {
  id: number;
  username: string;
  email: string;
  role: string; // 'farmer', 'consumer', 'admin'
  firstName?: string;
  lastName?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Type for creating a user (registration)
export interface CreateUserDTO {
  username: string;
  email: string;
  password: string;
  role: string; // 'farmer', 'consumer', 'admin'
  firstName?: string;
  lastName?: string;
}

// Type for updating a user (excluding sensitive fields)
export interface UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  isActive?: boolean;
}

// Type for login response
export interface LoginResponse {
  accessToken: string;
  user: User;
}

// Type for login request
export interface LoginDTO {
  username: string;
  password: string;
}
