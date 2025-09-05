import React from 'react';
import { Database, Download, Upload, Trash2, AlertTriangle } from 'lucide-react';
import { useKYCData } from '../hooks/useKYCData';

export const Settings: React.FC = () => {
  const { users, documents } = useKYCData();

  const exportData = () => {
    const data = {
      users,
      documents,
      exportedAt: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kyc-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to delete all KYC data? This action cannot be undone.')) {
      if (window.confirm('This will permanently delete all users and documents. Type "DELETE" to confirm.')) {
        localStorage.removeItem('kycData');
        window.location.reload();
      }
    }
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.users && data.documents) {
          localStorage.setItem('kycData', JSON.stringify({
            users: data.users,
            documents: data.documents,
            nextUserId: Math.max(...data.users.map((u: any) => u.id), 0) + 1,
            nextDocumentId: Math.max(...data.documents.map((d: any) => d.id), 0) + 1,
          }));
          window.location.reload();
        } else {
          alert('Invalid data format');
        }
      } catch (error) {
        alert('Error reading file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Database className="h-6 w-6 text-gray-600" />
        <h2 className="text-2xl font-bold text-gray-900">Settings & Data Management</h2>
      </div>

      {/* Data Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Data Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div>
              <div className="text-2xl font-bold text-blue-800">{users.length}</div>
              <div className="text-sm text-blue-600">Total Users</div>
            </div>
            <Database className="h-8 w-8 text-blue-600" />
          </div>
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
            <div>
              <div className="text-2xl font-bold text-green-800">{documents.length}</div>
              <div className="text-sm text-green-600">Total Documents</div>
            </div>
            <Database className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Data Management</h3>
        <div className="space-y-4">
          {/* Export Data */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Download className="h-5 w-5 text-green-600" />
              <div>
                <h4 className="font-medium text-gray-900">Export Data</h4>
                <p className="text-sm text-gray-600">Download all KYC data as JSON file</p>
              </div>
            </div>
            <button
              onClick={exportData}
              className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Export
            </button>
          </div>

          {/* Import Data */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Upload className="h-5 w-5 text-blue-600" />
              <div>
                <h4 className="font-medium text-gray-900">Import Data</h4>
                <p className="text-sm text-gray-600">Upload JSON file to restore KYC data</p>
              </div>
            </div>
            <label className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer">
              Import
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-lg shadow-sm border border-red-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          <h3 className="text-lg font-medium text-red-900">Danger Zone</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
            <div>
              <h4 className="font-medium text-red-900">Delete All Data</h4>
              <p className="text-sm text-red-700">Permanently remove all users and documents</p>
            </div>
            <button
              onClick={clearAllData}
              className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              <Trash2 className="h-4 w-4 inline mr-1" />
              Delete All
            </button>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Data Storage:</span>
            <span className="ml-2 font-medium">Browser Local Storage</span>
          </div>
          <div>
            <span className="text-gray-600">Data Persistence:</span>
            <span className="ml-2 font-medium">Local Only</span>
          </div>
          <div>
            <span className="text-gray-600">Last Updated:</span>
            <span className="ml-2 font-medium">{new Date().toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-gray-600">Version:</span>
            <span className="ml-2 font-medium">1.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};