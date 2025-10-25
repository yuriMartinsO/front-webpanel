import { Edit, Trash2, FileText, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { useHtmlPageStore } from '../../stores/htmlPageStore';
import { useToast } from '../ui/use-toast';
import type { HtmlPage } from '../../types';

interface HtmlPageListProps {
  onEdit: (page: HtmlPage) => void;
}

export const HtmlPageList = ({ onEdit }: HtmlPageListProps) => {
  const { pages, deletePage } = useHtmlPageStore();
  const { toast } = useToast();

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Tem certeza que deseja excluir a página "${title}"?`)) {
      deletePage(id);
      toast({
        title: "Sucesso",
        description: "Página excluída com sucesso"
      });
    }
  };

  const handlePreview = (htmlContent: string) => {
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(htmlContent);
      newWindow.document.close();
    }
  };

  if (pages.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Nenhuma página encontrada
          </p>
          <p className="text-gray-500 text-center">
            Comece criando sua primeira página HTML
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pages.map(page => (
        <Card key={page.id} className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-600" />
                {page.title}
              </CardTitle>
            </div>
            <Badge variant="outline" className="w-fit">
              /{page.slug}
            </Badge>
          </CardHeader>
          
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="text-sm text-gray-500">
                <p>
                  <span className="font-medium">Criada em:</span>{' '}
                  {new Date(page.createdAt).toLocaleDateString('pt-BR')}
                </p>
                {page.updatedAt !== page.createdAt && (
                  <p>
                    <span className="font-medium">Atualizada:</span>{' '}
                    {new Date(page.updatedAt).toLocaleDateString('pt-BR')}
                  </p>
                )}
              </div>
              
              {page.htmlContent && (
                <div className="bg-gray-50 p-2 rounded text-xs">
                  <p className="text-gray-600 truncate">
                    {page.htmlContent.replace(/<[^>]*>/g, '').substring(0, 100)}
                    {page.htmlContent.length > 100 ? '...' : ''}
                  </p>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onEdit(page)}
                  className="flex-1"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Editar
                </Button>
                
                {page.htmlContent && (
                  <Button 
                    size="sm" 
                    variant="secondary"
                    onClick={() => handlePreview(page.htmlContent)}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                )}
                
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => handleDelete(page.id, page.title)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};