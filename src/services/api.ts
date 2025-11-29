import { MOCK_USERS } from './mockData';
import { type User } from '../lib/types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchUsers = async (): Promise<User[]> => {
  await delay(500); 
  return Promise.resolve(MOCK_USERS);
};

export const fetchUserById = async (id: string): Promise<User | undefined> => {
  await delay(300);
  return MOCK_USERS.find((user) => user.id === id);
};