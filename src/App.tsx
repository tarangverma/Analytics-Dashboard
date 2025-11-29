import { BrowserRouter, Routes, Route, Navigate, Link, Outlet } from 'react-router-dom';
import { AnalyticsPage } from './pages/analytics';
import { UsersPage } from './pages/users';
import { UserDetailsPage } from './pages/UserDetailsPage';
import { LayoutDashboard, Users } from 'lucide-react';

const DashboardLayout = () => (
  <div className="flex h-screen bg-gray-50">
    {/* Sidebar */}
    <aside className="w-64 bg-white border-r border-gray-200 p-4">
      <div className="mb-8 text-xl font-bold text-blue-600">AdminDash</div>
      <nav className="space-y-2">
        <Link to="/users" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-gray-700">
          <Users size={20} /> Users
        </Link>
        <Link to="/analytics" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-gray-700">
          <LayoutDashboard size={20} /> Analytics
        </Link>
      </nav>
    </aside>
    {/* Main Content */}
    <main className="flex-1 overflow-auto">
      <Outlet />
    </main>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/users" replace />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="users/:id" element={<UserDetailsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;