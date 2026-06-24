import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import Register from '../pages/Register';
import Categories from '../pages/Categories';
import Dashboard from '../pages/Dashboard';
import Movies from '../pages/Movies';

const ProtectedRoute = ({ children, requiresAuth, requiresCategories }) => {
  const { isRegistered, hasCategoriesSelected } = useStore();

  if (requiresCategories && !hasCategoriesSelected) {
    return <Navigate to={isRegistered ? '/categories' : '/'} replace />;
  }
  if (requiresAuth && !isRegistered) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Register />} />
    <Route
      path="/categories"
      element={
        <ProtectedRoute requiresAuth>
          <Categories />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute requiresAuth requiresCategories>
          <Dashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/movies"
      element={
        <ProtectedRoute requiresAuth requiresCategories>
          <Movies />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
