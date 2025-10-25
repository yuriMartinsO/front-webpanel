import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ImageUpload } from '../ui/image-upload';
import { useToast } from '../ui/use-toast';

import { useProductStore } from '../../stores/productStore';
//import { useProductStore } from '../../stores/services/product-store-backend';

import { useCategoryStore } from '../../stores/categoryStore';
import type { Product, ProductImage } from '../../types';

interface ProductFormProps {
  product?: Product;
  onSuccess: () => void;
}

export const ProductForm = ({ product, onSuccess }: ProductFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sku: '',
    images: [] as ProductImage[],
    price: '',
    brand: '',
    categoryIds: [] as string[],
    categoryOrder: {} as Record<string, number>,
    customFields: {} as Record<string, any>
  });

  const { addProduct, updateProduct, customFieldDefinitions } = useProductStore();
  const { categories } = useCategoryStore();
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        sku: product.sku,
        images: product.images || [],
        price: product.price.toString(),
        brand: product.brand,
        categoryIds: product.categoryIds,
        categoryOrder: product.categoryOrder || {},
        customFields: product.customFields || {}
      });
    } else {
      // Inicializar campos customizados com valores padrão
      const initialCustomFields: Record<string, any> = {};
      customFieldDefinitions.forEach(field => {
        if (field.fieldOptions?.defaultValue !== undefined) {
          initialCustomFields[field.fieldName] = field.fieldOptions.defaultValue;
        } else {
          // Valores padrão por tipo
          switch (field.fieldType) {
            case 'string':
            case 'varchar':
            case 'text':
              initialCustomFields[field.fieldName] = '';
              break;
            case 'integer':
            case 'float':
              initialCustomFields[field.fieldName] = 0;
              break;
            case 'boolean':
              initialCustomFields[field.fieldName] = false;
              break;
            case 'array':
              initialCustomFields[field.fieldName] = '';
              break;
          }
        }
      });
      setFormData(prev => ({ ...prev, customFields: initialCustomFields }));
    }
  }, [product, customFieldDefinitions]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      categoryIds: checked 
        ? [...prev.categoryIds, categoryId]
        : prev.categoryIds.filter(id => id !== categoryId)
    }));
  };

  const handleCustomFieldChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      customFields: {
        ...prev.customFields,
        [fieldName]: value
      }
    }));
  };

  const renderCustomField = (field: any) => {
    const value = formData.customFields[field.fieldName] ?? '';
    
    switch (field.fieldType) {
      case 'string':
      case 'varchar':
        return (
          <Input
            type="text"
            value={value}
            onChange={(e) => handleCustomFieldChange(field.fieldName, e.target.value)}
            maxLength={field.fieldOptions?.maxLength}
            placeholder={`Digite ${field.fieldLabel.toLowerCase()}`}
            required={field.isRequired}
          />
        );
        
      case 'text':
        return (
          <Textarea
            value={value}
            onChange={(e) => handleCustomFieldChange(field.fieldName, e.target.value)}
            maxLength={field.fieldOptions?.maxLength}
            placeholder={`Digite ${field.fieldLabel.toLowerCase()}`}
            required={field.isRequired}
            rows={3}
          />
        );
        
      case 'integer':
        return (
          <Input
            type="number"
            step="1"
            value={value}
            onChange={(e) => handleCustomFieldChange(field.fieldName, parseInt(e.target.value) || 0)}
            placeholder={`Digite ${field.fieldLabel.toLowerCase()}`}
            required={field.isRequired}
          />
        );
        
      case 'float':
        return (
          <Input
            type="number"
            step="0.01"
            value={value}
            onChange={(e) => handleCustomFieldChange(field.fieldName, parseFloat(e.target.value) || 0)}
            placeholder={`Digite ${field.fieldLabel.toLowerCase()}`}
            required={field.isRequired}
          />
        );
        
      case 'boolean':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={field.fieldName}
              checked={!!value}
              onCheckedChange={(checked) => handleCustomFieldChange(field.fieldName, !!checked)}
            />
            <Label htmlFor={field.fieldName}>Sim</Label>
          </div>
        );
        
      case 'array':
        return (
          <Select
            value={value}
            onValueChange={(val) => handleCustomFieldChange(field.fieldName, val)}
          >
            <SelectTrigger>
              <SelectValue placeholder={`Selecione ${field.fieldLabel.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {field.fieldOptions?.arrayOptions?.map((option: string) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
        
      default:
        return null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.sku.trim() || !formData.price) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive"
      });
      return;
    }

    const price = parseFloat(formData.price);
    if (isNaN(price) || price < 0) {
      toast({
        title: "Erro",
        description: "Preço deve ser um número válido",
        variant: "destructive"
      });
      return;
    }

    // Validar campos customizados obrigatórios
    for (const field of customFieldDefinitions) {
      if (field.isRequired) {
        const value = formData.customFields[field.fieldName];
        if (value === undefined || value === null || value === '') {
          toast({
            title: "Erro",
            description: `O campo "${field.fieldLabel}" é obrigatório.`,
            variant: "destructive",
          });
          return;
        }
      }
    }

    try {
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        sku: formData.sku.trim(),
        images: formData.images,
        price,
        brand: formData.brand.trim(),
        categoryIds: formData.categoryIds,
        categoryOrder: formData.categoryOrder,
        customFields: formData.customFields
      };

      if (product) {
        updateProduct(product.id, productData);
        toast({
          title: "Sucesso",
          description: "Produto atualizado com sucesso"
        });
      } else {
        addProduct(productData);
        toast({
          title: "Sucesso", 
          description: "Produto criado com sucesso"
        });
      }
      
      setFormData({
        name: '',
        description: '',
        sku: '',
        images: [],
        price: '',
        brand: '',
        categoryIds: [],
        categoryOrder: {},
        customFields: {}
      });
      onSuccess();
    } catch (error) {
      console.error('Error saving product:', error);
      toast({
        title: "Erro",
        description: "Erro ao salvar produto",
        variant: "destructive"
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {product ? 'Editar Produto' : 'Novo Produto'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Nome do produto"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sku">SKU *</Label>
              <Input
                id="sku"
                name="sku"
                value={formData.sku}
                onChange={handleInputChange}
                placeholder="Código do produto"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Descrição do produto"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Preço *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="brand">Marca</Label>
              <Input
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                placeholder="Marca do produto"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Imagens do Produto</Label>
            <ImageUpload
              images={formData.images}
              onImagesChange={(images) => setFormData(prev => ({ ...prev, images }))}
              maxImages={5}
            />
          </div>

          <div className="space-y-2">
            <Label>Categorias</Label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map(category => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={category.id}
                    checked={formData.categoryIds.includes(category.id)}
                    onCheckedChange={(checked) => 
                      handleCategoryChange(category.id, !!checked)
                    }
                  />
                  <Label htmlFor={category.id} className="text-sm">
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
            {categories.length === 0 && (
              <p className="text-sm text-gray-500">
                Nenhuma categoria cadastrada
              </p>
            )}
          </div>

          {customFieldDefinitions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Campos Customizados</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customFieldDefinitions.map((field) => (
                  <div key={field.id}>
                    <Label htmlFor={field.fieldName}>
                      {field.fieldLabel}
                      {field.isRequired && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    {renderCustomField(field)}
                    {field.fieldOptions?.maxLength && ['string', 'varchar', 'text'].includes(field.fieldType) && (
                      <p className="text-sm text-gray-500 mt-1">
                        Máximo {field.fieldOptions.maxLength} caracteres
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex gap-2">
            <Button type="submit">
              {product ? 'Atualizar' : 'Criar'}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={onSuccess}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};