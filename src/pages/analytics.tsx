import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Mon', users: 400 },
  { name: 'Tue', users: 300 },
  { name: 'Wed', users: 500 },
  { name: 'Thu', users: 200 },
  { name: 'Fri', users: 600 },
];

const pieData = [
  { name: 'Active', value: 400 },
  { name: 'Inactive', value: 100 },
];
const COLORS = ['#0088FE', '#FF8042'];

export const AnalyticsPage = () => {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl dark:text-white font-bold">Analytics Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="h-80 bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md dark:border-gray-700 border">
          <h2 className="mb-4 font-semibold dark:text-white">Signups (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#4F46E5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        
        <div className="h-80 bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md dark:border-gray-700 border">
          <h2 className="mb-4 font-semibold dark:text-white">User Status Distribution</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};