import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { ProtectedRoute } from './routes/protectedRoute';
import Layout from './components/layout';
import './App.css';

import Login from './pages/login';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import Categories from './pages/categories';
import Expenses from './pages/expenses';
import Summary from './pages/summary';
import Settings from './pages/settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/summary" element={<Summary />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      {/* Toaster at root so toasts survive navigation */}
      <Toaster position="top-right" richColors closeButton />
    </BrowserRouter>
  );
}

export default App;