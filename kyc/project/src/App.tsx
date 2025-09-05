import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { AddUserForm } from './components/AddUserForm';
import { UsersList } from './components/UsersList';
import { DocumentsView } from './components/DocumentsView';
import { Settings } from './components/Settings';
import { useKYCData } from './hooks/useKYCData';

function App() {
  const [activeView, setActiveView] = useState('add-user');
  const { users, documents } = useKYCData();

  const renderContent = () => {
    switch (activeView) {
      case 'add-user':
        return <AddUserForm />;
      case 'view-users':
        return <UsersList />;
      case 'documents':
        return <DocumentsView />;
      case 'settings':
        return <Settings />;
      default:
        return <AddUserForm />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userCount={users.length} documentCount={documents.length} />
      <Navigation activeView={activeView} onViewChange={setActiveView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;