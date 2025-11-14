import { ClearanceLevel } from '../types';

/**
 * Masks SSN to show only last 4 digits or "*** RESTRICTED ***" if invalid
 */
export const maskSSN = (ssn: string, clearanceLevel: ClearanceLevel): string => {
  if (clearanceLevel >= 3) {
    return ssn;
  }
  if (ssn === '—' || !ssn || ssn.trim() === '') {
    return '*** RESTRICTED ***';
  }
  return `***-**-${ssn.slice(-4)}`;
};

/**
 * Masks address - shows "*** RESTRICTED ***" for low clearance
 */
export const maskAddress = (address: string, clearanceLevel: ClearanceLevel): string => {
  if (clearanceLevel >= 3) {
    return address;
  }
  return '*** RESTRICTED ***';
};

/**
 * Masks risk rating - shows "*** RESTRICTED ***" for low clearance
 */
export const maskRiskRating = (riskRating: string, clearanceLevel: ClearanceLevel): string => {
  if (clearanceLevel >= 3) {
    return riskRating;
  }
  return '*** RESTRICTED ***';
};

/**
 * Masks email addresses in RFI details - shows "*** RESTRICTED ***" for low clearance
 */
export const maskEmail = (text: string, clearanceLevel: ClearanceLevel): string => {
  if (clearanceLevel >= 3) {
    return text;
  }
  // Mask email addresses in the text
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g;
  return text.replace(emailRegex, '*** RESTRICTED ***');
};

/**
 * Masks sensitive investigation notes - shows "*** RESTRICTED ***" for low clearance
 */
export const maskSensitiveNote = (note: string | undefined, clearanceLevel: ClearanceLevel): string => {
  if (!note) return '';
  if (clearanceLevel >= 3) {
    return note;
  }
  // Check if note contains sensitive keywords
  const sensitiveKeywords = ['PEP', 'investigation', 'screening', 'risk', 'flag'];
  const hasSensitiveContent = sensitiveKeywords.some(keyword => 
    note.toLowerCase().includes(keyword.toLowerCase())
  );
  
  if (hasSensitiveContent) {
    return '*** RESTRICTED ***';
  }
  return note;
};

/**
 * Checks if user has required clearance level
 */
export const hasClearance = (userClearance: ClearanceLevel, requiredClearance: ClearanceLevel): boolean => {
  return userClearance >= requiredClearance;
};

/**
 * Checks if user has required role
 */
export const hasRole = (userRoles: string[], requiredRoles: string[]): boolean => {
  return requiredRoles.some(role => userRoles.includes(role));
};

