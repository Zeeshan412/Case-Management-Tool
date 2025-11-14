import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Role, ClearanceLevel } from '../types';

export const AccessRequest: React.FC = () => {
  const { user } = useAuth();
  const [requestedRole, setRequestedRole] = useState<Role>('Investigator');
  const [requestedClearance, setRequestedClearance] = useState<ClearanceLevel>(2);
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!user || user.role !== 'NewEmployee') {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl mb-4">Access Request</h1>
        <p className="text-gray-500">
          This page is only available for New Employees.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    // For now, we'll just show a success message
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReason('');
    }, 3000);
  };

  const roles: Role[] = ['Investigator', 'Auditor', 'Manager', 'Admin'];
  const clearances: ClearanceLevel[] = [2, 3, 4];

  return (
    <div className="p-8 max-w-[800px] mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-gray-900">
        Request Access
      </h1>
      <p className="text-gray-500 mb-8">
        Submit a request to upgrade your role and clearance level. Your request will be reviewed by a Manager or Admin.
      </p>

      {submitted ? (
        <div className="bg-green-100 border border-green-600 rounded-lg p-6 text-green-800 mb-8">
          <strong>Request Submitted!</strong> Your access request has been submitted and will be reviewed.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm">
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-gray-900">
              Current Status
            </label>
            <div className="p-4 bg-gray-50 rounded text-gray-500">
              Role: <strong>{user.role}</strong> | Clearance: <strong>{user.clearanceLevel}</strong>
            </div>
          </div>

          <div className="mb-6">
            <label
              htmlFor="requestedRole"
              className="block mb-2 font-semibold text-gray-900"
            >
              Requested Role
            </label>
            <select
              id="requestedRole"
              value={requestedRole}
              onChange={(e) => setRequestedRole(e.target.value as Role)}
              className="w-full p-3 border border-gray-300 rounded text-base"
            >
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label
              htmlFor="requestedClearance"
              className="block mb-2 font-semibold text-gray-900"
            >
              Requested Clearance Level
            </label>
            <select
              id="requestedClearance"
              value={requestedClearance}
              onChange={(e) => setRequestedClearance(Number(e.target.value) as ClearanceLevel)}
              className="w-full p-3 border border-gray-300 rounded text-base"
            >
              {clearances.map(clearance => (
                <option key={clearance} value={clearance}>{clearance}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label
              htmlFor="reason"
              className="block mb-2 font-semibold text-gray-900"
            >
              Reason for Request
            </label>
            <textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              rows={5}
              className="w-full p-3 border border-gray-300 rounded text-base font-sans"
              placeholder="Please explain why you need this access level..."
            />
          </div>

          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white border-none rounded text-base font-semibold cursor-pointer hover:bg-blue-700"
          >
            Submit Request
          </button>
        </form>
      )}
    </div>
  );
};
