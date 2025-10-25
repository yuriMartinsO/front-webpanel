import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Category } from '../types';

interface CategoryState {
  categories: Category[];
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  getCategoryById: (id: string) => Category | undefined;
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set, get) => ({
      categories: [],
      addCategory: (name: string) => {
        const newCategory: Category = {
          id: crypto.randomUUID(),
          name,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        console.log('Adding category:', newCategory);
        set(state => ({ categories: [...state.categories, newCategory] }));
      },
      updateCategory: (id: string, name: string) => {
        console.log('Updating category:', { id, name });
        set(state => ({
          categories: state.categories.map(category =>
            category.id === id
              ? { ...category, name, updatedAt: new Date().toISOString() }
              : category
          )
        }));
      },
      deleteCategory: (id: string) => {
        console.log('Deleting category:', id);
        set(state => ({
          categories: state.categories.filter(category => category.id !== id)
        }));
      },
      getCategoryById: (id: string) => {
        return get().categories.find(category => category.id === id);
      }
    }),
    {
      name: 'categories-storage'
    }
  )
);