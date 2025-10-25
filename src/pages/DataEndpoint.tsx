import { useEffect, useState } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { useProductStore } from '../stores/productStore';
import { useCategoryStore } from '../stores/categoryStore';
import { useConfigStore } from '../stores/configStore';
import { useHtmlPageStore } from '../stores/htmlPageStore';

export const DataEndpoint = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [data, setData] = useState<any>(null);

  const { products } = useProductStore();
  const { categories } = useCategoryStore();
  const { getConfig } = useConfigStore();
  const { pages } = useHtmlPageStore();

  const returnJson = searchParams.get('returnjson') === 'true';

  useEffect(() => {
    const section = searchParams.get('section');

    const buildProductData = () => ({
      success: true,
      section: 'products',
      count: products.length,
      data: products.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description,
        sku: product.sku,
        images: product.images?.map(img => ({
          id: img.id,
          name: img.name,
          base64: img.base64,
          size: img.size
        })) || [],
        price: product.price,
        brand: product.brand,
        categoryIds: product.categoryIds,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt
      }))
    });

    const buildData = () => {
      switch (section) {
        case 'produtos':
        case 'products':
          return buildProductData();

        case 'categorias':
        case 'categories':
          return {
            success: true,
            section: 'categories',
            count: categories.length,
            data: categories
          };

        case 'configuracoes':
        case 'config':
          return {
            success: true,
            section: 'config',
            data: getConfig()
          };

        case 'paginas':
        case 'pages':
          return {
            success: true,
            section: 'pages',
            count: pages.length,
            data: pages
          };

        case 'all':
          return {
            success: true,
            section: 'all',
            data: {
              products: buildProductData(),
              categories: {
                count: categories.length,
                items: categories
              },
              config: getConfig(),
              pages: {
                count: pages.length,
                items: pages
              }
            }
          };

        default:
          return {
            success: false,
            error: 'Section not specified or invalid',
            available_sections: ['products', 'categories', 'config', 'pages', 'all'],
            usage: 'Use ?section=SECTION_NAME',
            current_url: location.pathname + location.search,
            examples: [
              '/getdata?section=products',
              '/getdata?section=categories',
              '/getdata?section=config',
              '/getdata?section=pages',
              '/getdata?section=all'
            ]
          };
      }
    };

    setData(buildData());
  }, [searchParams, products, categories, pages, getConfig, location]);

  useEffect(() => {
    document.title = 'Data API Endpoint';
  }, []);

  // ✅ Render raw JSON if returnjson=true
  if (returnJson) {
    return (
      <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    );
  }

  // ✅ Default layout if returnjson is not set
  return (
    <div className="min-h-screen bg-black text-green-400 font-mono p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4 text-sm opacity-60">
          Data API Endpoint - {new Date().toISOString()}
        </div>

        <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm whitespace-pre-wrap">
          {JSON.stringify(data, null, 2)}
        </pre>

        {!searchParams.get('section') && (
          <div className="mt-6 p-4 bg-gray-900 rounded-lg">
            <div className="text-yellow-400 mb-2">Data API Endpoint</div>
            <div className="text-sm space-y-1 mb-4">
              <div className="text-white">Status: ✅ Online</div>
              <div className="text-white">Current URL: {location.pathname + location.search}</div>
            </div>
            <div className="text-yellow-400 mb-2">Available Endpoints :</div>
            <div className="text-sm space-y-1">
              <div>• <span className="text-cyan-400">/getdata?section=products</span></div>
              <div>• <span className="text-cyan-400">/getdata?section=categories</span></div>
              <div>• <span className="text-cyan-400">/getdata?section=config</span></div>
              <div>• <span className="text-cyan-400">/getdata?section=pages</span></div>
              <div>• <span className="text-cyan-400">/getdata?section=all</span></div>
            </div>
            <div className="mt-4 text-yellow-400 mb-2">Current Data Summary:</div>
            <div className="text-sm space-y-1">
              <div>• Produtos: {products.length}</div>
              <div>• Categorias: {categories.length}</div>
              <div>• Páginas: {pages.length}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
