import React from 'react';
import { Shield, Users, FileText } from 'lucide-react';

interface HeaderProps {
  userCount: number;
  documentCount: number;
}

export const Header: React.FC<HeaderProps> = ({ userCount, documentCount }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-blue-700" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">KYC Management</h1>
              <p className="text-sm text-gray-600">Know Your Customer Portal</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-gray-700">{userCount} Users</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <FileText className="h-4 w-4 text-green-600" />
              <span className="font-medium text-gray-700">{documentCount} Documents</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};