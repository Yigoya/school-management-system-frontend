import { Auth, User, UserRole } from '../types/auth';
import { getRandomEthiopianPerson, getRandomItem } from './mockData';

// Predefined users for easy login
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@school.et',
    username: 'admin',
    profile: {
      firstName: 'Abebe',
      lastName: 'Bekele',
      photoUrl: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    role: UserRole.ADMIN,
    status: 'active'
  },
  {
    id: '2',
    email: 'teacher@school.et',
    username: 'teacher',
    profile: {
      firstName: 'Yonas',
      lastName: 'Tadesse',
      photoUrl: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    role: UserRole.TEACHER,
    status: 'active'
  },
  {
    id: '3',
    email: 'student@school.et',
    username: 'student',
    profile: {
      firstName: 'Tigist',
      lastName: 'Haile',
      photoUrl: 'https://randomuser.me/api/portraits/women/3.jpg'
    },
    role: UserRole.STUDENT,
    status: 'active'
  },
  {
    id: '4',
    email: 'staff@school.et',
    username: 'staff',
    profile: {
      firstName: 'Dawit',
      lastName: 'Mekonnen',
      photoUrl: 'https://randomuser.me/api/portraits/men/4.jpg'
    },
    role: UserRole.STAFF,
    status: 'active'
  }
];

// Generate additional random users
const generateRandomUsers = (count: number): User[] => {
  return Array.from({ length: count }, (_, index) => {
    const person = getRandomEthiopianPerson();
    const roles = [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.STAFF];
    
    return {
      id: (mockUsers.length + index + 1).toString(),
      email: `${person.firstName.toLowerCase()}.${person.lastName.toLowerCase()}@school.et`,
      username: `${person.firstName.toLowerCase()}${getRandomItem(['123', '456', '789', ''])}`,
      profile: {
        firstName: person.firstName,
        lastName: person.lastName,
        photoUrl: `https://randomuser.me/api/portraits/${person.gender === 'male' ? 'men' : 'women'}/${getRandomItem([5, 6, 7, 8, 9, 10, 11, 12, 13, 14])}.jpg`
      },
      role: getRandomItem(roles),
      status: 'active'
    };
  });
};

// Combine predefined and random users
export const allMockUsers = [...mockUsers, ...generateRandomUsers(10)];

// Mock authentication function
export const mockLogin = (email: string, password: string): Promise<Auth | null> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      // Allow any password for predefined users
      const user = allMockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (user) {
        const authResponse: Auth = {
          user,
          token: `mock-jwt-token-${user.id}-${Date.now()}`,
          refreshToken: `mock-refresh-token-${user.id}-${Date.now()}`,
          expiresAt: Date.now() + 3600000 // 1 hour from now
        };
        resolve(authResponse);
      } else {
        resolve(null);
      }
    }, 800);
  });
};

// Get current user from token (mock implementation)
export const mockGetCurrentUser = (): Promise<User | null> => {
  return new Promise((resolve) => {
    const token = localStorage.getItem('authToken');
    
    if (!token) {
      resolve(null);
      return;
    }
    
    setTimeout(() => {
      // Extract user ID from token (in real app would be JWT decode)
      const matches = token.match(/mock-jwt-token-(\d+)-/);
      
      if (matches && matches[1]) {
        const userId = matches[1];
        const user = allMockUsers.find(u => u.id === userId);
        resolve(user || null);
      } else {
        resolve(null);
      }
    }, 500);
  });
};

// Mock logout
export const mockLogout = (): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 300);
  });
};

// Mock change password
export const mockChangePassword = (
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Password changed successfully'
      });
    }, 800);
  });
}; 