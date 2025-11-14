import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import AuthLayout from '../components/AuthLayout';
import { EmailIcon, LockIcon, EyeIcon, EyeOffIcon, CheckIcon } from '../assets/svg';

export const SignIn: React.FC = () => {
  const { users, signIn } = useAuth();
  const navigate = useNavigate();
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSignIn = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!selectedUserId) {
      setErrors({ user: 'Please select a user to sign in' });
      return;
    }

    setErrors({});
    signIn(selectedUserId);
    navigate('/');
  };

  const handleUserSelect = (userId: string) => {
    setSelectedUserId(userId);
    setErrors({});
  };

  return (
    <AuthLayout
      tagline="Case Management Tool"
      description="Select a user to sign in (Mock Authentication)"
    >
      <Card className="w-full border border-gray-200 bg-white shadow-lg rounded-lg">
        <CardContent className="space-y-4 md:space-y-5 px-6 md:px-8 py-6 md:py-8">
          <div className="text-left space-y-2 pb-3">
            <h1 className="text-[22px] md:text-[28px] font-bold text-gray-900">
              Welcome back!<br />Select a user to get started.
            </h1>
          </div>

          <form onSubmit={handleSignIn} className="space-y-3 md:space-y-4">
            {/* User Selection */}
            <div className="space-y-2">
              <label htmlFor="user" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <EmailIcon className="w-4 h-4 text-gray-700" />
                Select User
              </label>
              <select
                id="user"
                value={selectedUserId}
                onChange={(e) => handleUserSelect(e.target.value)}
                className={`h-[42px] md:h-[46px] w-full bg-blue-50 border-grey-300 focus:border-royalBlue focus:outline-none outline-none focus:ring-0 ring-0 rounded-[10px] px-3 shadow-none focus:shadow-[0px_4px_6px_0px_#DBEAFE] ${
                  errors.user ? 'border-red-500' : ''
                }`}
              >
                <option value="">Choose a user...</option>
                {users.map((user) => (
                  <option key={user.userId} value={user.userId}>
                    {user.name} - {user.role} (Clearance {user.clearanceLevel})
                  </option>
                ))}
              </select>
              {errors.user && <p className="text-xs text-red-500">{errors.user}</p>}
            </div>

            {/* Password Placeholder (for UI consistency) */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <LockIcon className="w-4 h-4 text-gray-700" />
                Password (Not Required)
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  disabled
                  placeholder="Mock authentication - password not required"
                  className="h-[42px] md:h-[46px] w-full bg-blue-50 border-grey-300 focus:border-royalBlue focus:outline-none outline-none focus:ring-0 ring-0 rounded-[10px] pr-10 px-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-none"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center transition-all duration-150 active:scale-95"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOffIcon className="w-5 h-5 text-gray-700" />
                  ) : (
                    <EyeIcon className="w-5 h-5 text-gray-700" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <div className="flex items-start space-x-2">
                <button
                  type="button"
                  onClick={() => setRememberMe(!rememberMe)}
                  className={`flex items-center justify-center border-2 rounded transition-all duration-150 active:scale-95 w-[18px] h-[18px] mt-0 ${
                    rememberMe
                      ? 'bg-royalBlue rounded-[2px] border-royalBlue'
                      : 'bg-white rounded-[2px] border-gray-300'
                  }`}
                >
                  {rememberMe && (
                    <CheckIcon className="w-3.5 h-3.5 text-white" />
                  )}
                </button>
                <label className="text-sm text-gray-700">Remember me</label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-5">
              <Button
                type="submit"
                className="w-full h-[50px] md:h-[57px] text-[18px] md:text-[20px] rounded-[100px] bg-royalBlue hover:bg-royalBlue text-white font-poppins disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 active:scale-95 active:shadow-inner"
              >
                Sign In
              </Button>
            </div>
          </form>

          {/* Alternative: Quick User Selection */}
          <div className="text-center space-y-4 mt-6">
            <div className="flex items-center justify-center space-x-4">
              <Separator className="flex-1 bg-[#E1E1E1]" />
              <span className="text-sm text-gray-500 px-4">Or select quickly</span>
              <Separator className="flex-1 bg-[#E1E1E1]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {users.slice(0, 4).map((user) => (
                <button
                  key={user.userId}
                  type="button"
                  onClick={() => {
                    handleUserSelect(user.userId);
                    handleSignIn();
                  }}
                  className="h-[45px] md:h-[50px] text-[13px] md:text-[14px] rounded-[100px] text-[#696969] border-[0.7px] border-[#E1E1E1] transition-all duration-150 active:scale-95 active:shadow-inner hover:bg-gray-50 flex items-center justify-center px-2"
                >
                  {user.name}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};
