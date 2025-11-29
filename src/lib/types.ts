export interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  avatar: string;
  createdAt: string;
}