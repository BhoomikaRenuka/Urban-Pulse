import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

/**
 * ProtectedRoute component that enforces role-based access control
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render if access is granted
 * @param {boolean} props.adminOnly - Whether this route is for admins only
 * @param {boolean} props.userOnly - Whether this route is for regular users only
 * @param {boolean} props.volunteerOnly - Whether this route is for volunteers only
 * @returns {React.ReactNode} - The protected route
 */
const ProtectedRoute = ({ children, adminOnly = false, userOnly = false, volunteerOnly = false }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  // If no user is logged in, redirect to appropriate login page
  if (!currentUser) {
    if (adminOnly) {
      return <Navigate to="/admin-login" state={{ from: location }} replace />;
    } else if (volunteerOnly) {
      return <Navigate to="/volunteer-login" state={{ from: location }} replace />;
    } else {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
  }

  // If admin route but user is not admin, redirect to appropriate dashboard
  if (adminOnly && !currentUser.isAdmin) {
    if (currentUser.isVolunteer) {
      return <Navigate to="/volunteer/dashboard" replace />;
    } else {
      return <Navigate to="/user/user" replace />;
    }
  }

  // If volunteer route but user is not volunteer, redirect to appropriate dashboard
  if (volunteerOnly && !currentUser.isVolunteer && !currentUser.isAdmin) {
    return <Navigate to="/user/user" replace />;
  }

  // If user route but user is volunteer or admin, redirect to appropriate dashboard
  if (userOnly && (currentUser.isVolunteer || currentUser.isAdmin)) {
    if (currentUser.isAdmin) {
      return <Navigate to="/admin/admindashboard" replace />;
    } else if (currentUser.isVolunteer) {
      return <Navigate to="/volunteer/dashboard" replace />;
    }
  }

  // If user route but user is admin, don't redirect - allow admins to view user pages if needed
  // This prevents potential redirect loops
  // if (userOnly && currentUser.isAdmin) {
  //   return <Navigate to="/admin/admindashboard" replace />;
  // }

  return children;
};

export default ProtectedRoute;
