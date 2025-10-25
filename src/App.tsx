import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { Toaster } from './components/ui/sonner';
import { LoginForm } from './components/forms/LoginForm';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/features/Dashboard';
import { ProductsPage } from './pages/ProductsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CustomFieldsPage } from './pages/CustomFieldsPage';
import { ConfigPage } from './pages/ConfigPage';
import { HtmlPagesPage } from './pages/HtmlPagesPage';
import { BackupPage } from './pages/BackupPage';
import { DataEndpoint } from './pages/DataEndpoint';
import { useAuth } from './hooks/useAuth';

const queryClient = new QueryClient();

// ✅ Router wrapper
function AppContent() {
  return (
    <Router>
      <RouterContent />
    </Router>
  );
}

// ✅ Conteúdo com roteamento e lógica de returnjson
function RouterContent() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const returnJson = searchParams.get('returnjson');

  if (returnJson === 'true') {
    return <DataEndpoint />;
  }

  return (
    <Routes>
      <Route path="/api/getdata" element={<DataEndpoint />} />
      <Route path="/getdata" element={<DataEndpoint />} />
      <Route path="/*" element={<MainApp />} />
    </Routes>
  );
}

// ✅ Componente principal da aplicação (autenticada)
function MainApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return <ProductsPage />;
      case 'categories':
        return <CategoriesPage />;
      case 'customfields':
        return <CustomFieldsPage />;
      case 'config':
        return <ConfigPage />;
      case 'pages':
        return <HtmlPagesPage />;
      case 'backup':
        return <BackupPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex flex-col md:flex-row">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-4 md:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

// ✅ Componente raiz
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster />
    </QueryClientProvider>
  );
}
