import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, ProductCustomFieldDefinition } from '../types';

interface ProductState {
  products: Product[];
  customFieldDefinitions: ProductCustomFieldDefinition[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
  updateProductOrderInCategory: (categoryId: string, productIds: string[]) => void;
  addCustomFieldDefinition: (field: Omit<ProductCustomFieldDefinition, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCustomFieldDefinition: (id: string, field: Omit<ProductCustomFieldDefinition, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteCustomFieldDefinition: (id: string) => void;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: [],
      customFieldDefinitions: [],
      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: crypto.randomUUID(),
          categoryOrder: productData.categoryOrder || {},
          customFields: productData.customFields || {},
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        console.log('Adding product:', newProduct);
        set(state => ({ products: [...state.products, newProduct] }));
      },
      updateProduct: (id: string, productData) => {
        console.log('Updating product:', { id, productData });
        set(state => ({
          products: state.products.map(product =>
            product.id === id
              ? { 
                  ...productData, 
                  id, 
                  createdAt: product.createdAt, 
                  updatedAt: new Date().toISOString(),
                  categoryOrder: productData.categoryOrder || product.categoryOrder || {},
                  customFields: productData.customFields || product.customFields || {}
                }
              : product
          )
        }));
      },
      deleteProduct: (id: string) => {
        console.log('Deleting product:', id);
        set(state => ({
          products: state.products.filter(product => product.id !== id)
        }));
      },
      getProductById: (id: string) => {
        return get().products.find(product => product.id === id);
      },
      getProductsByCategory: (categoryId: string) => {
        const products = get().products.filter(product => product.categoryIds.includes(categoryId));
        return products.sort((a, b) => {
          const orderA = a.categoryOrder[categoryId] || 0;
          const orderB = b.categoryOrder[categoryId] || 0;
          return orderA - orderB;
        });
      },
      updateProductOrderInCategory: (categoryId: string, productIds: string[]) => {
        set(state => ({
          products: state.products.map(product => {
            if (productIds.includes(product.id)) {
              const newOrder = productIds.indexOf(product.id);
              return {
                ...product,
                categoryOrder: {
                  ...product.categoryOrder,
                  [categoryId]: newOrder
                },
                updatedAt: new Date().toISOString()
              };
            }
            return product;
          })
        }));
      },
      addCustomFieldDefinition: (fieldData) => {
        const newField: ProductCustomFieldDefinition = {
          ...fieldData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        console.log('Adding custom field definition:', newField);
        set(state => ({ customFieldDefinitions: [...state.customFieldDefinitions, newField] }));
      },
      updateCustomFieldDefinition: (id: string, fieldData) => {
        console.log('Updating custom field definition:', { id, fieldData });
        set(state => ({
          customFieldDefinitions: state.customFieldDefinitions.map(field =>
            field.id === id
              ? { ...fieldData, id, createdAt: field.createdAt, updatedAt: new Date().toISOString() }
              : field
          )
        }));
      },
      deleteCustomFieldDefinition: (id: string) => {
        console.log('Deleting custom field definition:', id);
        set(state => ({
          customFieldDefinitions: state.customFieldDefinitions.filter(field => field.id !== id)
        }));
      }
    }),
    {
      name: 'products-storage'
    }
  )
);