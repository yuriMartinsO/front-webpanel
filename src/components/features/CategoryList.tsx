import { useState } from 'react';
import { Tag, Package, Edit, Trash2, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { useCategoryStore } from '../../stores/categoryStore';
import { useProductStore } from '../../stores/productStore';
import { useToast } from '../ui/use-toast';
import type { Category, Product } from '../../types';

interface CategoryListProps {
  onEdit: (category: Category) => void;
}

export const CategoryList = ({ onEdit }: CategoryListProps) => {
  const { categories, deleteCategory } = useCategoryStore();
  const { getProductsByCategory, updateProductOrderInCategory } = useProductStore();
  const { toast } = useToast();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const handleDelete = (id: string, name: string) => {
    const productsInCategory = getProductsByCategory(id);
    
    if (productsInCategory.length > 0) {
      toast({
        title: "Não é possível excluir",
        description: `A categoria "${name}" possui ${productsInCategory.length} produto(s) associado(s)`,
        variant: "destructive"
      });
      return;
    }
    
    if (window.confirm(`Tem certeza que deseja excluir a categoria "${name}"?`)) {
      deleteCategory(id);
      toast({
        title: "Sucesso",
        description: "Categoria excluída com sucesso"
      });
    }
  };

  const toggleCategoryExpansion = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const moveProduct = (categoryId: string, products: Product[], fromIndex: number, direction: 'up' | 'down') => {
    const newProducts = [...products];
    const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1;
    
    if (toIndex < 0 || toIndex >= newProducts.length) return;
    
    // Trocar produtos de posição
    [newProducts[fromIndex], newProducts[toIndex]] = [newProducts[toIndex], newProducts[fromIndex]];
    
    // Atualizar ordem no store
    const productIds = newProducts.map(p => p.id);
    updateProductOrderInCategory(categoryId, productIds);
    
    toast({
      title: "Sucesso",
      description: "Ordem dos produtos atualizada!",
    });
  };

  if (categories.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Tag className="h-12 w-12 text-gray-400 mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Nenhuma categoria encontrada
          </p>
          <p className="text-gray-500 text-center">
            Comece criando sua primeira categoria
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(category => {
        const productsCount = getProductsByCategory(category.id).length;
        
        return (
          <Card key={category.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <Tag className="h-5 w-5 mr-2 text-blue-600" />
                  {category.name}
                </CardTitle>
                <Badge variant="secondary">
                  <Package className="h-3 w-3 mr-1" />
                  {productsCount}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="flex flex-col space-y-3">
                <div className="text-sm text-gray-500">
                  <p>
                    <span className="font-medium">Produtos:</span> {productsCount}
                  </p>
                  <p>
                    <span className="font-medium">Criada em:</span>{' '}
                    {new Date(category.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                
                <div className="flex gap-2">
                  {productsCount > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleCategoryExpansion(category.id)}
                    >
                      {expandedCategories.has(category.id) ? 'Ocultar' : 'Ordenar'} Produtos
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onEdit(category)}
                    className="flex-1"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Editar
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={() => handleDelete(category.id, category.name)}
                    disabled={productsCount > 0}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                {productsCount > 0 && (
                  <p className="text-xs text-amber-600">
                    ⚠️ Para excluir, remova os produtos desta categoria primeiro
                  </p>
                )}
              </div>
            </CardContent>
            
            {expandedCategories.has(category.id) && (
              <div className="border-t bg-gray-50 p-4">
                <h4 className="font-medium mb-3">Ordenar Produtos nesta Categoria:</h4>
                <div className="space-y-2">
                  {getProductsByCategory(category.id).map((product, index, products) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-white border rounded">
                      <div className="flex items-center gap-3">
                        <GripVertical className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{product.name}</span>
                        <span className="text-sm text-gray-500">#{index + 1}</span>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={index === 0}
                          onClick={() => moveProduct(category.id, products, index, 'up')}
                        >
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={index === products.length - 1}
                          onClick={() => moveProduct(category.id, products, index, 'down')}
                        >
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
};