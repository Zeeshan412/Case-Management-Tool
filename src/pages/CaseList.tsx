import React from 'react';
import { Link } from 'react-router-dom';
import { SAMPLE_CASES } from '../data/seedData';

export const CaseList: React.FC = () => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-600/20 text-red-600';
      case 'High': return 'bg-orange-600/20 text-orange-600';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-600';
      case 'Low': return 'bg-green-600/20 text-green-600';
      default: return 'bg-gray-500/20 text-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-blue-600/20 text-blue-600';
      case 'In Progress': return 'bg-purple-600/20 text-purple-600';
      case 'Under Review': return 'bg-yellow-500/20 text-yellow-600';
      case 'Closed': return 'bg-gray-500/20 text-gray-600';
      default: return 'bg-gray-500/20 text-gray-600';
    }
  };

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Cases
        </h1>
      </div>
      <div className="flex flex-col gap-4">
        {SAMPLE_CASES.map(case_ => (
          <Link
            key={case_.id}
            to={`/cases/${case_.id}`}
            className="block bg-white p-6 rounded-lg shadow-sm no-underline text-inherit transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-xl font-semibold text-gray-900 m-0">
                {case_.title}
              </h2>
              <div className="flex gap-2 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(case_.severity)}`}>
                  {case_.severity}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(case_.status)}`}>
                  {case_.status}
                </span>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-gray-500 mb-2">
              <span>Assigned to: <strong>{case_.assignedTo}</strong></span>
              <span>Created: {new Date(case_.createdAt).toLocaleDateString()}</span>
              <span>Account: <strong>{case_.customer.accountId}</strong></span>
            </div>
            {case_.description && (
              <p className="text-gray-600 text-sm m-0">
                {case_.description}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};
