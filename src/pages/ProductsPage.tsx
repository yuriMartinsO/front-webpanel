import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ProductList } from '../components/features/ProductList';
import { ProductForm } from '../components/forms/ProductForm';
import type { Product } from '../types';

export const ProductsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();

  const handleCreate = () => {
    setEditingProduct(undefined);
    setShowForm(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingProduct(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center md:text-left">Produtos</h2>
        <Button onClick={handleCreate} className="w-full md:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Novo Produto
        </Button>
      </div>

      {showForm ? (
        <ProductForm 
          product={editingProduct}
          onSuccess={handleFormSuccess}
        />
      ) : (
        <ProductList onEdit={handleEdit} />
      )}
    </div>
  );
};