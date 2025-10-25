export interface ProductImage {
  id: string;
  base64: string;
  name: string;
  size: number;
}

export interface ProductCustomField {
  fieldName: string;
  fieldLabel: string;
  fieldType: 'string' | 'integer' | 'float' | 'text' | 'varchar' | 'boolean' | 'array';
  fieldOptions?: {
    maxLength?: number;
    arrayOptions?: string[];
    defaultValue?: any;
  };
  isRequired: boolean;
}

export interface ProductCustomFieldDefinition {
  id: string;
  fieldName: string;
  fieldLabel: string;
  fieldType: 'string' | 'integer' | 'float' | 'text' | 'varchar' | 'boolean' | 'array';
  fieldOptions: {
    maxLength?: number;
    arrayOptions?: string[];
    defaultValue?: any;
  };
  isRequired: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  images: ProductImage[];
  price: number;
  brand: string;
  categoryIds: string[];
  categoryOrder: Record<string, number>; // categoryId -> order position
  customFields: Record<string, any>; // fieldName -> value
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  email: string;
  isAuthenticated: boolean;
}

export interface BannerImage {
  id: string;
  base64: string;
  name: string;
  size: number;
}

export interface GeneralConfig {
  id: string;
  banner: string;
  bannerImages: BannerImage[];
  whatsapp: string;
  email: string;
  instagram: string;
  facebook: string;
  twitter: string;
  linkedin: string;
  horarioVenda: string;
  diasVenda: string;
  linkReclameAqui: string;
  telefoneFixo: string;
  createdAt: string;
  updatedAt: string;
}

export interface HtmlPage {
  id: string;
  title: string;
  slug: string;
  htmlContent: string;
  createdAt: string;
  updatedAt: string;
}