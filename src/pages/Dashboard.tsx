import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { SAMPLE_CASES } from '../data/seedData';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const totalCases = SAMPLE_CASES.length;
  const openCases = SAMPLE_CASES.filter(c => c.status === 'Open' || c.status === 'In Progress').length;
  const highSeverityCases = SAMPLE_CASES.filter(c => c.severity === 'High' || c.severity === 'Critical').length;
  const myCases = SAMPLE_CASES.filter(c => c.assignedTo === user.name).length;

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <h1 className="text-2xl font-bold mb-8 text-gray-900">
        Dashboard
      </h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-sm text-gray-500 mb-2">
            Total Cases
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {totalCases}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-sm text-gray-500 mb-2">
            Open Cases
          </div>
          <div className="text-3xl font-bold text-blue-600">
            {openCases}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-sm text-gray-500 mb-2">
            High Severity
          </div>
          <div className="text-3xl font-bold text-red-600">
            {highSeverityCases}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="text-sm text-gray-500 mb-2">
            My Cases
          </div>
          <div className="text-3xl font-bold text-green-600">
            {myCases}
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
          Recent Activity
        </h2>
        <div className="flex flex-col gap-4">
          {SAMPLE_CASES.flatMap(case_ => case_.activities)
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
            .slice(0, 5)
            .map(activity => (
              <div
                key={activity.id}
                className="p-4 border-l-4 border-blue-600 bg-gray-50 rounded"
              >
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">
                    {activity.type === 'StatusChange' ? 'Status Change' :
                     activity.type === 'TaskComplete' ? 'Task Completed' :
                     activity.type === 'RFI' ? 'RFI Sent' :
                     activity.type}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(activity.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="text-gray-600 text-sm">
                  {activity.description}
                </div>
                {activity.details && (
                  <div className="text-gray-500 text-xs mt-1">
                    {activity.details}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
