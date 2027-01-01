import { type UserResponse } from './user.mapper';

export type AuthResponse = {
  user: UserResponse;
  accessToken: string;
  refreshToken: string | null;
};
