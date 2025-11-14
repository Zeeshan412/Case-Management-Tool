import React from 'react';

// ==================== Domain Types ====================

export type Role = 'NewEmployee' | 'Investigator' | 'Auditor' | 'Manager' | 'Admin';
export type ClearanceLevel = 1 | 2 | 3 | 4;
export type ActivityType = 'Comment' | 'StatusChange' | 'TaskComplete' | 'RFI';

// ==================== Domain Interfaces ====================

export interface User {
  userId: string;
  name: string;
  role: Role;
  clearanceLevel: ClearanceLevel;
}

export interface Activity {
  id: string;
  type: ActivityType;
  timestamp: string;
  user: string;
  description: string;
  details?: string;
  reason?: string; // For StatusChange activities
}

export interface Case {
  id: string;
  title: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Under Review' | 'Closed';
  assignedTo: string;
  customer: {
    name: string;
    ssn: string; // Sensitive - requires clearance >= 3
    address: string; // Sensitive - requires clearance >= 3
    accountId: string;
    riskRating: string; // Sensitive - requires clearance >= 3
  };
  description?: string;
  createdAt: string;
  updatedAt: string;
  activities: Activity[];
}

export interface AccessRequest {
  id: string;
  userId: string;
  userName: string;
  requestedRole: Role;
  requestedClearance: ClearanceLevel;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
}

// ==================== Component Props Interfaces ====================

export interface AuthLayoutProps {
  children: React.ReactNode;
  tagline?: string;
  description?: string;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline';
  children: React.ReactNode;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
}

export interface AuthContextType {
  user: User | null;
  users: User[];
  signIn: (userId: string) => void;
  signOut: () => void;
  updateUser: (userId: string, updates: Partial<User>) => void;
}

export interface AuthProviderProps {
  children: React.ReactNode;
}

export interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: Role[];
  minClearance?: ClearanceLevel;
}

