import { useState, useEffect } from 'react';
import { User, Document, KYCData } from '../types';

const STORAGE_KEY = 'kycData';

const defaultData: KYCData = {
  users: [],
  documents: [],
  nextUserId: 1,
  nextDocumentId: 1,
};

export const useKYCData = () => {
  const [data, setData] = useState<KYCData>(defaultData);

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error parsing saved data:', error);
      }
    }
  }, []);

  const saveData = (newData: KYCData) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  };

  const createUser = (fullName: string, dateOfBirth: string, address: string): User => {
    const newUser: User = {
      id: data.nextUserId,
      fullName,
      dateOfBirth,
      address,
      createdAt: new Date().toISOString(),
    };

    const newData = {
      ...data,
      users: [...data.users, newUser],
      nextUserId: data.nextUserId + 1,
    };

    saveData(newData);
    return newUser;
  };

  const uploadDocument = (userId: number, documentType: string, documentNumber: string): Document => {
    const newDocument: Document = {
      id: data.nextDocumentId,
      userId,
      documentType,
      documentNumber,
      verificationStatus: 'Pending',
      createdAt: new Date().toISOString(),
    };

    const newData = {
      ...data,
      documents: [...data.documents, newDocument],
      nextDocumentId: data.nextDocumentId + 1,
    };

    saveData(newData);
    return newDocument;
  };

  const updateUserAddress = (userId: number, newAddress: string): boolean => {
    const userIndex = data.users.findIndex(u => u.id === userId);
    if (userIndex === -1) return false;

    const updatedUsers = [...data.users];
    updatedUsers[userIndex] = { ...updatedUsers[userIndex], address: newAddress };

    saveData({
      ...data,
      users: updatedUsers,
    });
    return true;
  };

  const updateDocumentStatus = (documentId: number, status: 'Pending' | 'Verified' | 'Rejected'): boolean => {
    const docIndex = data.documents.findIndex(d => d.id === documentId);
    if (docIndex === -1) return false;

    const updatedDocuments = [...data.documents];
    updatedDocuments[docIndex] = { ...updatedDocuments[docIndex], verificationStatus: status };

    saveData({
      ...data,
      documents: updatedDocuments,
    });
    return true;
  };

  const deleteUser = (userId: number): boolean => {
    const userExists = data.users.some(u => u.id === userId);
    if (!userExists) return false;

    const newData = {
      ...data,
      users: data.users.filter(u => u.id !== userId),
      documents: data.documents.filter(d => d.userId !== userId),
    };

    saveData(newData);
    return true;
  };

  const getUserDocuments = (userId: number): Document[] => {
    return data.documents.filter(d => d.userId === userId);
  };

  return {
    users: data.users,
    documents: data.documents,
    createUser,
    uploadDocument,
    updateUserAddress,
    updateDocumentStatus,
    deleteUser,
    getUserDocuments,
  };
};