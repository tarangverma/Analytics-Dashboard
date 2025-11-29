import { useParams } from 'react-router-dom';
import { useUserStore } from '../store/useUserStore';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 chars"),
  status: z.enum(["Active", "Inactive"]),
});

type FormData = z.infer<typeof schema>;

export const UserDetailsPage = () => {
  const { id } = useParams();
  const { users, updateUser } = useUserStore();
  const user = users.find((u) => u.id === id);
  const [isModalOpen, setModalOpen] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name, status: user?.status }
  });

  const onSubmit = (data: FormData) => {
    if (user) {
      updateUser(user.id, data);
      setModalOpen(false);
    }
  };

  if (!user) return <div>User not found</div>;

  return (
    <div className="p-6 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <div className="flex items-center gap-4 mb-6">
          <img src={user.avatar} className="w-20 h-20 rounded-full" />
          <div>
            <h1 className="text-2xl dark:text-white font-bold">{user.name}</h1>
            <p className="text-gray-500">{user.email}</p>
            <span className={`mt-2 inline-block px-3 py-1 rounded-full text-sm ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {user.status}
            </span>
          </div>
          <button onClick={() => setModalOpen(true)} className="ml-auto bg-blue-600 text-white px-4 py-2 rounded">Edit User</button>
        </div>

        {/* Modal Overlay */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96">
              <h2 className="text-xl dark:text-white font-bold mb-4">Edit User</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm dark:text-white font-medium">Name</label>
                  <input {...register("name")} className="w-full border p-2 rounded dark:bg-gray-800 dark:text-white" />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm dark:text-white font-medium">Status</label>
                  <select {...register("status")} className="w-full border p-2 rounded dark:bg-gray-800 dark:text-white">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded dark:bg-gray-800 dark:text-white">Cancel</button>
                  <button type="submit" className="px-4 py-2 dark:bg-gray-800 dark:text-white dark:border-gray-100 border bg-blue-600 text-white rounded">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};