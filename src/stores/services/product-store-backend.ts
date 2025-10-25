import { create } from 'zustand';
import type { Product, ProductCustomFieldDefinition } from '../../types';

interface ProductState {
  products: Product[];
  customFieldDefinitions: ProductCustomFieldDefinition[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
  loadProducts: () => void;
}

const API_URL = import.meta.env.VITE_API_URL;

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  customFieldDefinitions: [],

  loadProducts: async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const products = await response.json();
      set({ products });
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
    }
  },

  addProduct: async (productData) => {
    try {
      // 1. Salva no backend
      const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...productData,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        })
      });
      const newProduct = await response.json();

      // 2. Atualiza estado local (MESMA lógica de antes)
      set(state => ({ 
        products: [...state.products, newProduct] 
      }));

    } catch (error) {
      console.error('Erro ao criar produto:', error);
      throw error; // ⬅️ IMPORTANTE: propaga o erro
    }
  },

  updateProduct: async (id: string, productData) => {
    try {
      // 1. Atualiza no backend
      await fetch(`${API_URL}/product`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...productData,
          updatedAt: new Date().toISOString()
        })
      });

      // 2. Atualiza estado local (MESMA lógica)
      set(state => ({
        products: state.products.map(product =>
          product.id === id
            ? { 
                ...productData, 
                id, 
                createdAt: product.createdAt, 
                updatedAt: new Date().toISOString()
              }
            : product
        )
      }));

    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      throw error;
    }
  },

  // ✅ DELETE PRODUCT (casca igual)
  deleteProduct: async (id: string) => {
    try {
      // 1. Deleta no backend
      await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE'
      });

      // 2. Atualiza estado local (MESMA lógica)
      set(state => ({
        products: state.products.filter(product => product.id !== id)
      }));

    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      throw error;
    }
  },

  // ✅ FUNÇÕES DE CONSULTA (PERMANECEM IGUAIS!)
  getProductById: (id: string) => {
    return get().products.find(product => product.id === id);
  },

  getProductsByCategory: (categoryId: string) => {
    const products = get().products.filter(product => 
      product.categoryIds.includes(categoryId)
    );
    return products.sort((a, b) => {
      const orderA = a.categoryOrder[categoryId] || 0;
      const orderB = b.categoryOrder[categoryId] || 0;
      return orderA - orderB;
    });
  },

  // ✅ FUNÇÕES QUE NÃO PRECISAM DE BACKEND (mantidas)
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

  // ✅ CUSTOM FIELDS (podem ficar locais ou ir para backend)
  addCustomFieldDefinition: (fieldData) => {
    const newField: ProductCustomFieldDefinition = {
      ...fieldData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    set(state => ({ 
      customFieldDefinitions: [...state.customFieldDefinitions, newField] 
    }));
  }
}));
// 🔄 REMOVER persist() - não precisa mais salvar localmente