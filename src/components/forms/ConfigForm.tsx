import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { ImageUpload } from '../ui/image-upload';
import { useConfigStore } from '../../stores/configStore';
import { useToast } from '../ui/use-toast';
import type { BannerImage } from '../../types';

export const ConfigForm = () => {
  const { config, updateConfig, getConfig } = useConfigStore();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    banner: '',
    bannerImages: [] as BannerImage[],
    whatsapp: '',
    email: '',
    instagram: '',
    facebook: '',
    twitter: '',
    linkedin: '',
    horarioVenda: '',
    diasVenda: '',
    linkReclameAqui: '',
    telefoneFixo: ''
  });

  useEffect(() => {
    const currentConfig = getConfig();
    setFormData({
      banner: currentConfig.banner || '',
      bannerImages: currentConfig.bannerImages || [],
      whatsapp: currentConfig.whatsapp || '',
      email: currentConfig.email || '',
      instagram: currentConfig.instagram || '',
      facebook: currentConfig.facebook || '',
      twitter: currentConfig.twitter || '',
      linkedin: currentConfig.linkedin || '',
      horarioVenda: currentConfig.horarioVenda || '',
      diasVenda: currentConfig.diasVenda || '',
      linkReclameAqui: currentConfig.linkReclameAqui || '',
      telefoneFixo: currentConfig.telefoneFixo || ''
    });
  }, [config, getConfig]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig(formData);
    toast({
      title: "Sucesso",
      description: "Configurações salvas com sucesso"
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Banner Principal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="banner">URL do Banner (Legado)</Label>
            <Input
              id="banner"
              type="url"
              placeholder="https://exemplo.com/banner.jpg"
              value={formData.banner}
              onChange={(e) => handleChange('banner', e.target.value)}
            />
          </div>
          
          <div>
            <Label>Imagens de Banner</Label>
            <ImageUpload
              images={formData.bannerImages}
              onImagesChange={(images) => setFormData(prev => ({ ...prev, bannerImages: images }))}
              maxImages={5}
            />
            <p className="text-sm text-gray-500 mt-1">
              Faça upload de até 5 imagens para usar como banner
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contatos</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="whatsapp">WhatsApp</Label>
            <Input
              id="whatsapp"
              placeholder="(11) 99999-9999"
              value={formData.whatsapp}
              onChange={(e) => handleChange('whatsapp', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="contato@empresa.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="telefoneFixo">Telefone Fixo</Label>
            <Input
              id="telefoneFixo"
              placeholder="(11) 3333-3333"
              value={formData.telefoneFixo}
              onChange={(e) => handleChange('telefoneFixo', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Redes Sociais</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="instagram">Instagram</Label>
            <Input
              id="instagram"
              type="url"
              placeholder="https://instagram.com/usuario"
              value={formData.instagram}
              onChange={(e) => handleChange('instagram', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="facebook">Facebook</Label>
            <Input
              id="facebook"
              type="url"
              placeholder="https://facebook.com/pagina"
              value={formData.facebook}
              onChange={(e) => handleChange('facebook', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="twitter">Twitter</Label>
            <Input
              id="twitter"
              type="url"
              placeholder="https://twitter.com/usuario"
              value={formData.twitter}
              onChange={(e) => handleChange('twitter', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              type="url"
              placeholder="https://linkedin.com/company/empresa"
              value={formData.linkedin}
              onChange={(e) => handleChange('linkedin', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Informações de Venda</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="horarioVenda">Horário de Atendimento</Label>
            <Input
              id="horarioVenda"
              placeholder="Segunda a Sexta: 8h às 18h"
              value={formData.horarioVenda}
              onChange={(e) => handleChange('horarioVenda', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="diasVenda">Dias de Funcionamento</Label>
            <Input
              id="diasVenda"
              placeholder="Segunda a Sábado"
              value={formData.diasVenda}
              onChange={(e) => handleChange('diasVenda', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="linkReclameAqui">Link Reclame Aqui</Label>
            <Input
              id="linkReclameAqui"
              type="url"
              placeholder="https://reclameaqui.com.br/empresa"
              value={formData.linkReclameAqui}
              onChange={(e) => handleChange('linkReclameAqui', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" className="w-full">
        <Save className="h-4 w-4 mr-2" />
        Salvar Configurações
      </Button>
    </form>
  );
};