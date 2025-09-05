import React, { useState } from 'react';
import { User, Calendar, MapPin, FileText, Edit2, Trash2, Check, X } from 'lucide-react';
import { useKYCData } from '../hooks/useKYCData';
import { Document } from '../types';

export const UsersList: React.FC = () => {
  const { users, getUserDocuments, updateUserAddress, deleteUser, updateDocumentStatus } = useKYCData();
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingAddress, setEditingAddress] = useState('');
  const [expandedUserId, setExpandedUserId] = useState<number | null>(null);

  const handleEditAddress = (userId: number, currentAddress: string) => {
    setEditingUserId(userId);
    setEditingAddress(currentAddress);
  };

  const handleSaveAddress = (userId: number) => {
    updateUserAddress(userId, editingAddress);
    setEditingUserId(null);
    setEditingAddress('');
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setEditingAddress('');
  };

  const handleDeleteUser = (userId: number, userName: string) => {
    if (window.confirm(`Are you sure you want to delete ${userName}? This will also delete all their documents.`)) {
      deleteUser(userId);
    }
  };

  const toggleUserExpansion = (userId: number) => {
    setExpandedUserId(expandedUserId === userId ? null : userId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Verified': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  const handleDocumentStatusChange = (docId: number, status: 'Pending' | 'Verified' | 'Rejected') => {
    updateDocumentStatus(docId, status);
  };

  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
        <p className="text-gray-600">Get started by adding your first user.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">All Users</h2>
        <span className="text-sm text-gray-600">{users.length} total users</span>
      </div>

      <div className="grid gap-6">
        {users.map((user) => {
          const userDocuments = getUserDocuments(user.id);
          const isExpanded = expandedUserId === user.id;
          const isEditing = editingUserId === user.id;

          return (
            <div key={user.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <User className="h-6 w-6 text-blue-600" />
                      <h3 className="text-xl font-semibold text-gray-900">{user.fullName}</h3>
                      <span className="text-sm text-gray-500">ID: {user.id}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">Born: {new Date(user.dateOfBirth).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <FileText className="h-4 w-4" />
                        <span className="text-sm">{userDocuments.length} documents</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2 mb-4">
                      <MapPin className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                      {isEditing ? (
                        <div className="flex-1 flex items-center space-x-2">
                          <textarea
                            value={editingAddress}
                            onChange={(e) => setEditingAddress(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            rows={2}
                          />
                          <button
                            onClick={() => handleSaveAddress(user.id)}
                            className="p-1 text-green-600 hover:text-green-700"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-1 text-red-600 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex-1 flex items-start justify-between">
                          <span className="text-sm text-gray-700">{user.address || 'No address provided'}</span>
                          <button
                            onClick={() => handleEditAddress(user.id, user.address)}
                            className="ml-2 p-1 text-gray-400 hover:text-gray-600"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleUserExpansion(user.id)}
                      className="px-3 py-1 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md"
                    >
                      {isExpanded ? 'Hide Documents' : 'View Documents'}
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.id, user.fullName)}
                      className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Documents</h4>
                    {userDocuments.length === 0 ? (
                      <p className="text-gray-500 text-sm">No documents uploaded</p>
                    ) : (
                      <div className="space-y-3">
                        {userDocuments.map((doc: Document) => (
                          <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3">
                                <span className="font-medium text-gray-900">{doc.documentType}</span>
                                <span className="text-sm text-gray-600">#{doc.documentNumber}</span>
                              </div>
                              <div className="mt-1 text-xs text-gray-500">
                                Added: {new Date(doc.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(doc.verificationStatus)}`}>
                                {doc.verificationStatus}
                              </span>
                              <select
                                value={doc.verificationStatus}
                                onChange={(e) => handleDocumentStatusChange(doc.id, e.target.value as any)}
                                className="text-xs border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                              >
                                <option value="Pending">Pending</option>
                                <option value="Verified">Verified</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};