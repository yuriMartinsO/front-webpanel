import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GeneralConfig } from '../types';

interface ConfigState {
  config: GeneralConfig | null;
  updateConfig: (config: Partial<Omit<GeneralConfig, 'id' | 'createdAt' | 'updatedAt'>>) => void;
  getConfig: () => GeneralConfig;
}

const defaultConfig: GeneralConfig = {
  id: 'general-config',
  banner: '',
  bannerImages: [],
  whatsapp: '',
  email: '',
  instagram: '',
  facebook: '',
  twitter: '',
  linkedin: '',
  horarioVenda: '',
  diasVenda: '',
  linkReclameAqui: '',
  telefoneFixo: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export const useConfigStore = create<ConfigState>()(
  persist(
    (set, get) => ({
      config: null,
      updateConfig: (updates) => {
        console.log('Updating config:', updates);
        const currentConfig = get().config || defaultConfig;
        const updatedConfig: GeneralConfig = {
          ...currentConfig,
          ...updates,
          updatedAt: new Date().toISOString()
        };
        set({ config: updatedConfig });
      },
      getConfig: () => {
        const config = get().config;
        if (!config) {
          set({ config: defaultConfig });
          return defaultConfig;
        }
        return config;
      }
    }),
    {
      name: 'config-storage'
    }
  )
);