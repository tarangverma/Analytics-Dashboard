import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnalyticsPage } from './pages/analytics';
import { UsersPage } from './pages/users';
import { UserDetailsPage } from './pages/UserDetailsPage';
import DashboardLayout from './components/ui/DashboardLayout';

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