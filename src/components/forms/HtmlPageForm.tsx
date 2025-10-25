import { useState, useEffect } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { useHtmlPageStore } from '../../stores/htmlPageStore';
import { useToast } from '../ui/use-toast';
import type { HtmlPage } from '../../types';

interface HtmlPageFormProps {
  page?: HtmlPage;
  onSuccess: () => void;
}

export const HtmlPageForm = ({ page, onSuccess }: HtmlPageFormProps) => {
  const { addPage, updatePage } = useHtmlPageStore();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    htmlContent: ''
  });

  useEffect(() => {
    if (page) {
      setFormData({
        title: page.title,
        slug: page.slug,
        htmlContent: page.htmlContent
      });
    } else {
      setFormData({
        title: '',
        slug: '',
        htmlContent: ''
      });
    }
  }, [page]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast({
        title: "Erro",
        description: "O título é obrigatório",
        variant: "destructive"
      });
      return;
    }

    if (!formData.slug.trim()) {
      toast({
        title: "Erro", 
        description: "O slug é obrigatório",
        variant: "destructive"
      });
      return;
    }

    if (page) {
      updatePage(page.id, formData.title, formData.slug, formData.htmlContent);
      toast({
        title: "Sucesso",
        description: "Página atualizada com sucesso"
      });
    } else {
      addPage(formData.title, formData.slug, formData.htmlContent);
      toast({
        title: "Sucesso",
        description: "Página criada com sucesso"
      });
    }
    
    onSuccess();
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: prev.slug || title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
    }));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>
          {page ? 'Editar Página' : 'Nova Página'}
        </CardTitle>
        <Button variant="outline" onClick={onSuccess}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                placeholder="Ex: Quem Somos"
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="slug">Slug (URL) *</Label>
              <Input
                id="slug"
                placeholder="quem-somos"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                URL amigável para a página (use apenas letras, números e hífen)
              </p>
            </div>
          </div>
          
          <div>
            <Label htmlFor="htmlContent">Conteúdo HTML</Label>
            <Textarea
              id="htmlContent"
              placeholder="Digite o conteúdo HTML da página..."
              value={formData.htmlContent}
              onChange={(e) => setFormData(prev => ({ ...prev, htmlContent: e.target.value }))}
              rows={15}
              className="font-mono text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">
              Você pode usar HTML completo aqui. Ex: &lt;h1&gt;Título&lt;/h1&gt;&lt;p&gt;Conteúdo&lt;/p&gt;
            </p>
          </div>

          <Button type="submit" className="w-full">
            <Save className="h-4 w-4 mr-2" />
            {page ? 'Atualizar' : 'Criar'} Página
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};