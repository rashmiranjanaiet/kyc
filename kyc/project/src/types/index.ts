export interface User {
  id: number;
  fullName: string;
  dateOfBirth: string;
  address: string;
  createdAt: string;
}

export interface Document {
  id: number;
  userId: number;
  documentType: string;
  documentNumber: string;
  verificationStatus: 'Pending' | 'Verified' | 'Rejected';
  createdAt: string;
}

export interface KYCData {
  users: User[];
  documents: Document[];
  nextUserId: number;
  nextDocumentId: number;
}