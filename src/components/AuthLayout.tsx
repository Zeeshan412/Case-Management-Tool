import React from 'react';
import { AuthLayoutProps } from '../types';

const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  tagline = 'Case Management Tool',
  description = 'Sign in to access your account',
}) => {
  return (
    <div className="h-screen flex overflow-hidden">
      {/* Left Side - Image/Content */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-royalBlue to-blue-700 items-center justify-center p-12">
        <div className="max-w-md text-white">
          <h2 className="text-4xl font-bold mb-4">{tagline}</h2>
          <p className="text-lg text-blue-100">{description}</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-6 lg:p-8 bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-md py-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

