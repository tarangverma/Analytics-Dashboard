import { type User } from '../lib/types';

// Here i am generating 50 dummy users
export const MOCK_USERS: User[] = Array.from({ length: 50 }, (_, i) => ({
  id: (i + 1).toString(),
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: Math.random() > 0.3 ? 'Active' : 'Inactive',
  avatar: `https://i.pravatar.cc/150?u=${i + 1}`,
  createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
}));