import { Link, Outlet } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { LayoutDashboard, Users } from "lucide-react";

export default function DashboardLayout() {

  return (
    <div className={`flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200`}>
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 transition-colors duration-200">
        <div className="mb-8 text-xl font-bold text-blue-600 dark:text-blue-400">AdminDash</div>
        <ThemeToggle />
        <nav className="space-y-2 mt-4">
          <Link to="/users" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors duration-200">
            <Users size={20} /> Users
          </Link>
          <Link to="/analytics" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors duration-200">
            <LayoutDashboard size={20} /> Analytics
          </Link>
        </nav>
      </aside>
      
      <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <Outlet />
      </main>
    </div>
  );
}