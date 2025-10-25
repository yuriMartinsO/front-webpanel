import { Download, Database, FileText, Package, Tag, Settings } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useProductStore } from '../../stores/productStore';
import { useCategoryStore } from '../../stores/categoryStore';
import { useConfigStore } from '../../stores/configStore';
import { useHtmlPageStore } from '../../stores/htmlPageStore';
import { useToast } from '../ui/use-toast';

export const BackupExport = () => {
  const { products } = useProductStore();
  const { categories } = useCategoryStore();
  const { getConfig } = useConfigStore();
  const { pages } = useHtmlPageStore();
  const { toast } = useToast();

  const convertToCSV = (data: any[], filename: string) => {
    if (data.length === 0) {
      toast({
        title: "Aviso",
        description: `Nenhum dado encontrado para ${filename}`,
        variant: "destructive"
      });
      return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header] || '';
          // Escape commas and quotes in CSV
          return typeof value === 'string' && (value.includes(',') || value.includes('"')) 
            ? `"${value.replace(/"/g, '""')}"` 
            : value;
        }).join(',')
      )
    ].join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Sucesso",
      description: `${filename} exportado com sucesso!`
    });
  };

  const exportProducts = () => {
    const productsData = products.map(product => ({
      id: product.id,
      nome: product.name,
      descricao: product.description,
      sku: product.sku,
      imagens: product.images?.map(img => img.base64).join('||') || '',
      nomes_imagens: product.images?.map(img => img.name).join('||') || '',
      preco: product.price,
      marca: product.brand,
      categorias: product.categoryIds.join(';'),
      criado_em: product.createdAt,
      atualizado_em: product.updatedAt
    }));
    convertToCSV(productsData, 'produtos');
  };

  const exportCategories = () => {
    const categoriesData = categories.map(category => ({
      id: category.id,
      nome: category.name,
      criada_em: category.createdAt,
      atualizada_em: category.updatedAt
    }));
    convertToCSV(categoriesData, 'categorias');
  };

  const exportConfig = () => {
    const config = getConfig();
    const configData = [{
      banner: config.banner,
      whatsapp: config.whatsapp,
      email: config.email,
      instagram: config.instagram,
      facebook: config.facebook,
      twitter: config.twitter,
      linkedin: config.linkedin,
      horario_venda: config.horarioVenda,
      dias_venda: config.diasVenda,
      link_reclame_aqui: config.linkReclameAqui,
      telefone_fixo: config.telefoneFixo,
      criado_em: config.createdAt,
      atualizado_em: config.updatedAt
    }];
    convertToCSV(configData, 'configuracoes');
  };

  const exportPages = () => {
    const pagesData = pages.map(page => ({
      id: page.id,
      titulo: page.title,
      slug: page.slug,
      conteudo_html: page.htmlContent,
      criada_em: page.createdAt,
      atualizada_em: page.updatedAt
    }));
    convertToCSV(pagesData, 'paginas');
  };

  const exportAllData = () => {
    exportProducts();
    setTimeout(() => exportCategories(), 500);
    setTimeout(() => exportConfig(), 1000);
    setTimeout(() => exportPages(), 1500);
    
    toast({
      title: "Exportação Completa",
      description: "Todos os dados foram exportados com sucesso!"
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Backup e Exportação</h2>
      
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="flex items-center p-4">
            <Package className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Produtos</p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-4">
            <Tag className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Categorias</p>
              <p className="text-2xl font-bold">{categories.length}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-4">
            <FileText className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Páginas</p>
              <p className="text-2xl font-bold">{pages.length}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-4">
            <Settings className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Configurações</p>
              <p className="text-2xl font-bold">1</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="h-5 w-5 mr-2" />
              Exportação Individual
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              onClick={exportProducts} 
              variant="outline" 
              className="w-full justify-start"
              disabled={products.length === 0}
            >
              <Package className="h-4 w-4 mr-2" />
              Exportar Produtos ({products.length})
            </Button>
            
            <Button 
              onClick={exportCategories} 
              variant="outline" 
              className="w-full justify-start"
              disabled={categories.length === 0}
            >
              <Tag className="h-4 w-4 mr-2" />
              Exportar Categorias ({categories.length})
            </Button>
            
            <Button 
              onClick={exportPages} 
              variant="outline" 
              className="w-full justify-start"
              disabled={pages.length === 0}
            >
              <FileText className="h-4 w-4 mr-2" />
              Exportar Páginas ({pages.length})
            </Button>
            
            <Button 
              onClick={exportConfig} 
              variant="outline" 
              className="w-full justify-start"
            >
              <Settings className="h-4 w-4 mr-2" />
              Exportar Configurações
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Download className="h-5 w-5 mr-2" />
              Backup Completo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <p className="text-gray-600">
                Baixe todos os dados do sistema em arquivos CSV separados
              </p>
              <Button 
                onClick={exportAllData}
                className="w-full"
                size="lg"
              >
                <Download className="h-5 w-5 mr-2" />
                Exportar Todos os Dados
              </Button>
              <p className="text-xs text-gray-500">
                Será gerado um arquivo CSV para cada tipo de dado
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-900 mb-1">Sobre os arquivos CSV</p>
              <p className="text-blue-700">
                Os arquivos CSV podem ser abertos no Excel, Google Sheets ou qualquer editor de planilhas. 
                Eles contêm todos os dados cadastrados no sistema e podem ser usados para backup ou migração.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};