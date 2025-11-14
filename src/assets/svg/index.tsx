// SVG Assets - Using Lucide React Icons as default
// You can replace these with your own SVG files if needed

import { Mail, Lock, Eye, EyeOff, Check, Chrome } from 'lucide-react';
import React from 'react';

// Email icon component
export const EmailIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <Mail className={className} />
);

// Lock icon component
export const LockIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <Lock className={className} />
);

// Eye icon component (for show password)
export const EyeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <Eye className={className} />
);

// Eye off icon component (for hide password)
export const EyeOffIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <EyeOff className={className} />
);

// Check icon component
export const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <Check className={className} strokeWidth={3} />
);

// Google icon component
export const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <Chrome className={className} />
);

// For backward compatibility with img src usage, export as image sources
// These will be used as React components instead
export const email1 = EmailIcon;
export const lock = LockIcon;
export const eye = EyeIcon;
export const whiteCheck = CheckIcon;
export const googleIcon = GoogleIcon;

