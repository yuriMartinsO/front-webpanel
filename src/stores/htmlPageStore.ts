import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { HtmlPage } from '../types';

interface HtmlPageState {
  pages: HtmlPage[];
  addPage: (title: string, slug: string, htmlContent: string) => void;
  updatePage: (id: string, title: string, slug: string, htmlContent: string) => void;
  deletePage: (id: string) => void;
  getPageById: (id: string) => HtmlPage | undefined;
  getPageBySlug: (slug: string) => HtmlPage | undefined;
}

export const useHtmlPageStore = create<HtmlPageState>()(
  persist(
    (set, get) => ({
      pages: [],
      addPage: (title: string, slug: string, htmlContent: string) => {
        const newPage: HtmlPage = {
          id: crypto.randomUUID(),
          title,
          slug: slug.toLowerCase().replace(/\s+/g, '-'),
          htmlContent,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        console.log('Adding page:', newPage);
        set(state => ({ pages: [...state.pages, newPage] }));
      },
      updatePage: (id: string, title: string, slug: string, htmlContent: string) => {
        console.log('Updating page:', { id, title, slug });
        set(state => ({
          pages: state.pages.map(page =>
            page.id === id
              ? { 
                  ...page, 
                  title, 
                  slug: slug.toLowerCase().replace(/\s+/g, '-'), 
                  htmlContent,
                  updatedAt: new Date().toISOString() 
                }
              : page
          )
        }));
      },
      deletePage: (id: string) => {
        console.log('Deleting page:', id);
        set(state => ({
          pages: state.pages.filter(page => page.id !== id)
        }));
      },
      getPageById: (id: string) => {
        return get().pages.find(page => page.id === id);
      },
      getPageBySlug: (slug: string) => {
        return get().pages.find(page => page.slug === slug);
      }
    }),
    {
      name: 'html-pages-storage'
    }
  )
);