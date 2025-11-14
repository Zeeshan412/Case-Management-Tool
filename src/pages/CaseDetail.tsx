import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { SAMPLE_CASES } from '../data/seedData';
import { maskSSN, maskAddress, maskRiskRating, maskEmail, maskSensitiveNote } from '../utils/masking';

export const CaseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const case_ = SAMPLE_CASES.find(c => c.id === id);

  if (!user) return null;
  if (!case_) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl mb-4">Case Not Found</h1>
        <Link to="/cases" className="text-blue-600 no-underline">
          Back to Cases
        </Link>
      </div>
    );
  }

  const canViewSensitiveData = user.clearanceLevel >= 3;

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'Comment': return '💬';
      case 'StatusChange': return '🔄';
      case 'TaskComplete': return '✅';
      case 'RFI': return '📧';
      default: return '📝';
    }
  };

  const formatActivityType = (type: string) => {
    switch (type) {
      case 'StatusChange': return 'Status Change';
      case 'TaskComplete': return 'Task Completed';
      case 'RFI': return 'RFI Sent';
      default: return type;
    }
  };

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="mb-6">
        <Link
          to="/cases"
          className="text-blue-600 no-underline text-sm mb-4 inline-block"
        >
          ← Back to Cases
        </Link>
      </div>

      <div className="grid grid-cols-[2fr_1fr] gap-8">
        <div>
          <h1 className="text-2xl font-bold mb-4 text-gray-900">
            {case_.title}
          </h1>
          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Case Information
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Status:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {case_.status}
                </div>
              </div>
              <div>
                <span className="text-gray-500">Severity:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {case_.severity}
                </div>
              </div>
              <div>
                <span className="text-gray-500">Assigned To:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {case_.assignedTo}
                </div>
              </div>
              <div>
                <span className="text-gray-500">Created:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {new Date(case_.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
            {case_.description && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-gray-500 text-sm">Description:</span>
                <p className="text-gray-900 mt-2">{case_.description}</p>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Activity Timeline
            </h2>
            <div className="flex flex-col gap-4">
              {case_.activities
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map(activity => (
                  <div
                    key={activity.id}
                    className="flex gap-4 p-4 border-l-4 border-blue-600 bg-gray-50 rounded"
                  >
                    <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-900">
                          {formatActivityType(activity.type)}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(activity.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-gray-600 text-sm mb-1">
                        {activity.description}
                      </div>
                      {activity.reason && (
                        <div className="text-gray-500 text-xs italic mb-1">
                          Reason: {activity.reason}
                        </div>
                      )}
                      {activity.details && (
                        <div className="text-gray-500 text-xs mt-1">
                          {activity.type === 'RFI' 
                            ? maskEmail(activity.details, user.clearanceLevel)
                            : maskSensitiveNote(activity.details, user.clearanceLevel)
                          }
                        </div>
                      )}
                      <div className="text-xs text-gray-400 mt-1">
                        by {activity.user}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Customer Information
            </h2>
            <div className="flex flex-col gap-3 text-sm">
              <div>
                <span className="text-gray-500">Name:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {case_.customer.name}
                </div>
              </div>
              <div>
                <span className="text-gray-500">Account ID:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {case_.customer.accountId}
                </div>
              </div>
              <div>
                <span className="text-gray-500">SSN:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {maskSSN(case_.customer.ssn, user.clearanceLevel)}
                  {!canViewSensitiveData && (
                    <span className="text-xs text-gray-400 ml-2">
                      (Masked - Insufficient Clearance)
                    </span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-500">Address:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {maskAddress(case_.customer.address, user.clearanceLevel)}
                  {!canViewSensitiveData && (
                    <span className="text-xs text-gray-400 ml-2 block mt-1">
                      (Masked - Insufficient Clearance)
                    </span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-500">Risk Rating:</span>
                <div className="font-semibold text-gray-900 mt-1">
                  {maskRiskRating(case_.customer.riskRating, user.clearanceLevel)}
                  {!canViewSensitiveData && (
                    <span className="text-xs text-gray-400 ml-2">
                      (Masked - Insufficient Clearance)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
