import { create } from 'zustand';
import { type User } from '../lib/types';
import { MOCK_USERS } from '../services/mockData';

interface UserState {
  users: User[];
  setUsers: (users: User[]) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
}

export const useUserStore = create<UserState>((set) => ({
  users: MOCK_USERS, 
  setUsers: (users) => set({ users }),
  updateUser: (id, updates) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === id ? { ...user, ...updates } : user
      ),
    })),
}));