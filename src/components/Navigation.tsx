import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Navigation: React.FC = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  const canAccessAccessManager = user.role === 'Manager' || user.role === 'Admin';
  const canRequestAccess = user.role === 'NewEmployee';

  return (
    <nav className="bg-gray-800 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <div className="flex gap-8 items-center">
        <Link
          to="/"
          className="text-white no-underline font-bold text-xl"
        >
          CMT
        </Link>
        <div className="flex gap-6">
          <Link
            to="/"
            className={`no-underline px-4 py-2 rounded transition-colors ${
              isActive('/') 
                ? 'text-blue-400 bg-blue-400/10' 
                : 'text-white hover:bg-gray-700'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/cases"
            className={`no-underline px-4 py-2 rounded transition-colors ${
              isActive('/cases') 
                ? 'text-blue-400 bg-blue-400/10' 
                : 'text-white hover:bg-gray-700'
            }`}
          >
            Cases
          </Link>
          {canAccessAccessManager && (
            <Link
              to="/access"
              className={`no-underline px-4 py-2 rounded transition-colors ${
                isActive('/access') 
                  ? 'text-blue-400 bg-blue-400/10' 
                  : 'text-white hover:bg-gray-700'
              }`}
            >
              Access Manager
            </Link>
          )}
          {canRequestAccess && (
            <Link
              to="/request-access"
              className={`no-underline px-4 py-2 rounded transition-colors ${
                isActive('/request-access') 
                  ? 'text-blue-400 bg-blue-400/10' 
                  : 'text-white hover:bg-gray-700'
              }`}
            >
              Request Access
            </Link>
          )}
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm text-gray-400">
          {user.name} ({user.role}, Clearance {user.clearanceLevel})
        </span>
        <button
          onClick={signOut}
          className="bg-red-600 text-white border-none px-4 py-2 rounded cursor-pointer text-sm hover:bg-red-700"
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
};
