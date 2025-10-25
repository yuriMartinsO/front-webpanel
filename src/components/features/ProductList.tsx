import { useState, useEffect } from 'react';
import { Edit, Trash2, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
//import { ImageUpload } from '../ui/image-upload';

import { useProductStore } from '../../stores/productStore';
//import { useProductStore } from '../../stores/services/product-store-backend';

import { useCategoryStore } from '../../stores/categoryStore';
import { useToast } from '../ui/use-toast';
import type { Product } from '../../types';

interface ProductListProps {
  onEdit: (product: Product) => void;
}

export const ProductList = ({ onEdit }: ProductListProps) => {
  //const { products, deleteProduct, loadProducts } = useProductStore();
  const { products, deleteProduct } = useProductStore();
  const { categories, getCategoryById } = useCategoryStore();
  const { toast } = useToast();

  // useEffect(() => {
  //   loadProducts();
  // }, []);

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o produto "${name}"?`)) {
      deleteProduct(id);
      toast({
        title: "Sucesso",
        description: "Produto excluído com sucesso"
      });
    }
  };

  const getCategoryNames = (categoryIds: string[]) => {
    return categoryIds
      .map(id => getCategoryById(id)?.name)
      .filter(Boolean);
  };

  if (products.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Package className="h-12 w-12 text-gray-400 mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Nenhum produto encontrado
          </p>
          <p className="text-gray-500 text-center">
            Comece criando seu primeiro produto
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <Card key={product.id} className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            {product.images && product.images.length > 0 && (
              <div className="aspect-video w-full mb-3 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.images[0].base64}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.images.length > 1 && (
                  <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                    +{product.images.length - 1}
                  </div>
                )}
              </div>
            )}
            <CardTitle className="text-lg">{product.name}</CardTitle>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-green-600">
                R$ {product.price.toFixed(2)}
              </span>
              <Badge variant="outline">
                {product.sku}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0">
            {product.description && (
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {product.description}
              </p>
            )}
            
            {product.brand && (
              <p className="text-sm text-gray-500 mb-2">
                <span className="font-medium">Marca:</span> {product.brand}
              </p>
            )}
            
            {product.categoryIds.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {getCategoryNames(product.categoryIds).map(categoryName => (
                  <Badge key={categoryName} variant="secondary" className="text-xs">
                    {categoryName}
                  </Badge>
                ))}
              </div>
            )}
            
            <div className="flex gap-2">
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onEdit(product)}
                className="flex-1"
              >
                <Edit className="h-4 w-4 mr-1" />
                Editar
              </Button>
              <Button 
                size="sm" 
                variant="destructive"
                onClick={() => handleDelete(product.id, product.name)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};