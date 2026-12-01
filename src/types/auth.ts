import { Profile } from './teacher';

export interface UserProfile {
  firstName: string;
  lastName: string;
  photoUrl?: string;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  STAFF = 'STAFF',
}

export enum Language {
  ENGLISH = 'ENGLISH',
  AMHARIC = 'AMHARIC',
  AFAN_OROMO = 'AFAN_OROMO',
}

export interface User {
  id: string;
  email: string;
  username?: string;
  profile: Profile;
  role: string;
  status: 'active' | 'inactive';
}

export interface Auth {
  user: User;
  token: string;
  refreshToken?: string;
  expiresAt?: number;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  refreshToken: string | null;
  lastActive: number | null; // For session timeout tracking
}

export interface SessionState {
  isIdle: boolean;
  lastActivity: number;
  warningDisplayed: boolean;
}

// For role-based access control
export interface ProtectedRouteProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
} 