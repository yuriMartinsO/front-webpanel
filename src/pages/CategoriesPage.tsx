import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { CategoryList } from '../components/features/CategoryList';
import { CategoryForm } from '../components/forms/CategoryForm';
import type { Category } from '../types';

export const CategoriesPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();

  const handleCreate = () => {
    setEditingCategory(undefined);
    setShowForm(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingCategory(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center md:text-left">Categorias</h2>
        <Button onClick={handleCreate} className="w-full md:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Nova Categoria
        </Button>
      </div>

      {showForm ? (
        <CategoryForm 
          category={editingCategory}
          onSuccess={handleFormSuccess}
        />
      ) : (
        <CategoryList onEdit={handleEdit} />
      )}
    </div>
  );
};