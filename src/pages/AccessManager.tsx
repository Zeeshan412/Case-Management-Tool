import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Role, ClearanceLevel } from '../types';

export const AccessManager: React.FC = () => {
  const { users, updateUser } = useAuth();
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState<Role>('NewEmployee');
  const [editClearance, setEditClearance] = useState<ClearanceLevel>(1);

  const handleEdit = (user: typeof users[0]) => {
    setEditingUserId(user.userId);
    setEditRole(user.role);
    setEditClearance(user.clearanceLevel);
  };

  const handleSave = (userId: string) => {
    updateUser(userId, {
      role: editRole,
      clearanceLevel: editClearance,
    });
    setEditingUserId(null);
  };

  const handleCancel = () => {
    setEditingUserId(null);
  };

  const roles: Role[] = ['NewEmployee', 'Investigator', 'Auditor', 'Manager', 'Admin'];
  const clearances: ClearanceLevel[] = [1, 2, 3, 4];

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-gray-900">
        User Access Manager
      </h1>
      <p className="text-gray-500 mb-8">
        Manage user roles and clearance levels. Changes are saved to localStorage.
      </p>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-left font-semibold text-gray-900">Name</th>
              <th className="p-4 text-left font-semibold text-gray-900">Role</th>
              <th className="p-4 text-left font-semibold text-gray-900">Clearance</th>
              <th className="p-4 text-left font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={user.userId}
                className={index < users.length - 1 ? 'border-b border-gray-200' : ''}
              >
                <td className="p-4 text-gray-900">{user.name}</td>
                <td className="p-4">
                  {editingUserId === user.userId ? (
                    <select
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value as Role)}
                      className="p-2 border border-gray-300 rounded text-sm"
                    >
                      {roles.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-gray-900">{user.role}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingUserId === user.userId ? (
                    <select
                      value={editClearance}
                      onChange={(e) => setEditClearance(Number(e.target.value) as ClearanceLevel)}
                      className="p-2 border border-gray-300 rounded text-sm"
                    >
                      {clearances.map(clearance => (
                        <option key={clearance} value={clearance}>{clearance}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-gray-900">{user.clearanceLevel}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingUserId === user.userId ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSave(user.userId)}
                        className="px-4 py-2 bg-green-600 text-white border-none rounded cursor-pointer text-sm hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 bg-gray-500 text-white border-none rounded cursor-pointer text-sm hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleEdit(user)}
                      className="px-4 py-2 bg-blue-600 text-white border-none rounded cursor-pointer text-sm hover:bg-blue-700"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
