import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { useQuery } from '@tanstack/react-query'; 
import { useUserStore } from '../store/useUserStore';
import { fetchUsers } from '../services/api';
import { Table } from '../components/ui/Table';
import { TableSkeleton } from '../components/ui/Skeleton'; 

export const UsersPage = () => {

  const { data: fetchedUsers, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const { users, setUsers } = useUserStore();

  useEffect(() => {
    if (fetchedUsers) {
      setUsers(fetchedUsers);
    }
  }, [fetchedUsers, setUsers]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const filteredUsers = useMemo(() => {
  
    return users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [users, search, statusFilter]);

  const paginatedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl dark:text-white font-bold">User Management</h1>
        <div className="flex gap-2">
          <input
            placeholder="Search users..."
            className="border p-2 rounded dark:bg-gray-800 dark:text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select 
            className="border p-2 rounded dark:bg-gray-800 dark:text-white" 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
      
      {isLoading ? ( 
        <TableSkeleton rows={pageSize} columns={5} />
      ) : (
        <>
          <Table 
            data={paginatedUsers}
            columns={[
              { header: 'User', accessor: (u) => <div className="flex items-center gap-2"><img src={u.avatar} className="w-8 h-8 rounded-full"/><span>{u.name}</span></div> },
              { header: 'Email', accessor: (u) => u.email },
              { header: 'Status', accessor: (u) => (
                <span className={`px-2 py-1 rounded-full text-xs ${u.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {u.status}
                </span>
              )},
              { header: 'Actions', accessor: (u) => (
                <Link to={`/users/${u.id}`} className="text-blue-600 hover:text-blue-800"><Eye size={18} /></Link>
              )},
            ]}
          />
         
          <div className="flex justify-between mt-4">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-4 py-2 border rounded disabled:opacity-50">Previous</button>
            <span>Page {page} of {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-4 py-2 border rounded disabled:opacity-50">Next</button>
          </div>
        </>
      )}
    </div>
  );
};