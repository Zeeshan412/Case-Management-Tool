import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ProtectedRouteProps } from '../types';

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRoles,
  minClearance,
}) => {
  const { user } = useAuth();

  // Must be signed in
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Check role requirement
  if (requiredRoles && !requiredRoles.includes(user.role)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <h1 className="text-2xl mb-4 text-red-600">403 Forbidden</h1>
        <p className="text-lg text-gray-500 mb-4">
          You do not have permission to access this page.
        </p>
        <p className="text-sm text-gray-400">
          Required role: {requiredRoles.join(' or ')}
          {minClearance && ` | Minimum clearance: ${minClearance}`}
        </p>
      </div>
    );
  }

  // Check clearance requirement
  if (minClearance && user.clearanceLevel < minClearance) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <h1 className="text-2xl mb-4 text-red-600">403 Forbidden</h1>
        <p className="text-lg text-gray-500 mb-4">
          You do not have sufficient clearance to access this page.
        </p>
        <p className="text-sm text-gray-400">
          Your clearance: {user.clearanceLevel} | Required: {minClearance}
        </p>
      </div>
    );
  }

  return <>{children}</>;
};
