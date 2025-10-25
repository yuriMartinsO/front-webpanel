import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { HtmlPageList } from '../components/features/HtmlPageList';
import { HtmlPageForm } from '../components/forms/HtmlPageForm';
import type { HtmlPage } from '../types';

export const HtmlPagesPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingPage, setEditingPage] = useState<HtmlPage | undefined>();

  const handleCreate = () => {
    setEditingPage(undefined);
    setShowForm(true);
  };

  const handleEdit = (page: HtmlPage) => {
    setEditingPage(page);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingPage(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center md:text-left">Páginas HTML</h2>
        <Button onClick={handleCreate} className="w-full md:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Nova Página
        </Button>
      </div>

      {showForm ? (
        <HtmlPageForm 
          page={editingPage}
          onSuccess={handleFormSuccess}
        />
      ) : (
        <HtmlPageList onEdit={handleEdit} />
      )}
    </div>
  );
};