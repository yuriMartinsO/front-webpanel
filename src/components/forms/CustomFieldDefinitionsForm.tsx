import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Textarea } from '../ui/textarea';
import { Trash2, Plus } from 'lucide-react';
import { useProductStore } from '../../stores/productStore';
import { useToast } from '../ui/use-toast';
import type { ProductCustomFieldDefinition } from '../../types';

interface CustomFieldDefinitionsFormProps {
  onClose?: () => void;
}

export function CustomFieldDefinitionsForm({ onClose }: CustomFieldDefinitionsFormProps) {
  const { customFieldDefinitions, addCustomFieldDefinition, updateCustomFieldDefinition, deleteCustomFieldDefinition } = useProductStore();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fieldName: '',
    fieldLabel: '',
    fieldType: 'string' as const,
    isRequired: false,
    maxLength: '',
    arrayOptions: '',
    defaultValue: ''
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fieldName.trim() || !formData.fieldLabel.trim()) {
      toast({
        title: "Erro",
        description: "Nome do campo e rótulo são obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    // Verificar se já existe um campo com este nome (exceto se for edição)
    const existingField = customFieldDefinitions.find(
      field => field.fieldName === formData.fieldName && field.id !== editingId
    );
    
    if (existingField) {
      toast({
        title: "Erro",
        description: "Já existe um campo com este nome.",
        variant: "destructive",
      });
      return;
    }

    const fieldOptions: any = {};
    
    if (formData.maxLength && ['string', 'varchar', 'text'].includes(formData.fieldType)) {
      fieldOptions.maxLength = parseInt(formData.maxLength);
    }
    
    if (formData.arrayOptions && formData.fieldType === 'array') {
      fieldOptions.arrayOptions = formData.arrayOptions.split(',').map(s => s.trim()).filter(s => s);
    }
    
    if (formData.defaultValue) {
      let defaultValue = formData.defaultValue;
      if (formData.fieldType === 'integer') defaultValue = parseInt(formData.defaultValue);
      if (formData.fieldType === 'float') defaultValue = parseFloat(formData.defaultValue);
      if (formData.fieldType === 'boolean') defaultValue = formData.defaultValue === 'true';
      fieldOptions.defaultValue = defaultValue;
    }

    const fieldDefinition = {
      fieldName: formData.fieldName,
      fieldLabel: formData.fieldLabel,
      fieldType: formData.fieldType,
      isRequired: formData.isRequired,
      fieldOptions
    };

    if (editingId) {
      updateCustomFieldDefinition(editingId, fieldDefinition);
      toast({
        title: "Sucesso",
        description: "Campo customizado atualizado com sucesso!",
      });
    } else {
      addCustomFieldDefinition(fieldDefinition);
      toast({
        title: "Sucesso",
        description: "Campo customizado criado com sucesso!",
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      fieldName: '',
      fieldLabel: '',
      fieldType: 'string',
      isRequired: false,
      maxLength: '',
      arrayOptions: '',
      defaultValue: ''
    });
    setEditingId(null);
  };

  const handleEdit = (field: ProductCustomFieldDefinition) => {
    setFormData({
      fieldName: field.fieldName,
      fieldLabel: field.fieldLabel,
      fieldType: field.fieldType,
      isRequired: field.isRequired,
      maxLength: field.fieldOptions?.maxLength?.toString() || '',
      arrayOptions: field.fieldOptions?.arrayOptions?.join(', ') || '',
      defaultValue: field.fieldOptions?.defaultValue?.toString() || ''
    });
    setEditingId(field.id);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este campo customizado?')) {
      deleteCustomFieldDefinition(id);
      toast({
        title: "Sucesso",
        description: "Campo customizado excluído com sucesso!",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? 'Editar Campo Customizado' : 'Novo Campo Customizado'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fieldName">Nome do Campo *</Label>
                <Input
                  id="fieldName"
                  type="text"
                  value={formData.fieldName}
                  onChange={(e) => setFormData(prev => ({ ...prev, fieldName: e.target.value }))}
                  placeholder="ex: cor, tamanho, peso"
                  required
                />
              </div>

              <div>
                <Label htmlFor="fieldLabel">Rótulo do Campo *</Label>
                <Input
                  id="fieldLabel"
                  type="text"
                  value={formData.fieldLabel}
                  onChange={(e) => setFormData(prev => ({ ...prev, fieldLabel: e.target.value }))}
                  placeholder="ex: Cor do Produto"
                  required
                />
              </div>

              <div>
                <Label htmlFor="fieldType">Tipo do Campo</Label>
                <Select
                  value={formData.fieldType}
                  onValueChange={(value: any) => setFormData(prev => ({ ...prev, fieldType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="string">String (Texto Curto)</SelectItem>
                    <SelectItem value="varchar">Varchar (Texto Limitado)</SelectItem>
                    <SelectItem value="text">Text (Texto Longo)</SelectItem>
                    <SelectItem value="integer">Integer (Número Inteiro)</SelectItem>
                    <SelectItem value="float">Float (Número Decimal)</SelectItem>
                    <SelectItem value="boolean">Boolean (Verdadeiro/Falso)</SelectItem>
                    <SelectItem value="array">Array (Lista de Opções)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="defaultValue">Valor Padrão</Label>
                <Input
                  id="defaultValue"
                  type="text"
                  value={formData.defaultValue}
                  onChange={(e) => setFormData(prev => ({ ...prev, defaultValue: e.target.value }))}
                  placeholder="Valor padrão (opcional)"
                />
              </div>
            </div>

            {['string', 'varchar', 'text'].includes(formData.fieldType) && (
              <div>
                <Label htmlFor="maxLength">Tamanho Máximo</Label>
                <Input
                  id="maxLength"
                  type="number"
                  value={formData.maxLength}
                  onChange={(e) => setFormData(prev => ({ ...prev, maxLength: e.target.value }))}
                  placeholder="ex: 255"
                />
              </div>
            )}

            {formData.fieldType === 'array' && (
              <div>
                <Label htmlFor="arrayOptions">Opções do Array</Label>
                <Textarea
                  id="arrayOptions"
                  value={formData.arrayOptions}
                  onChange={(e) => setFormData(prev => ({ ...prev, arrayOptions: e.target.value }))}
                  placeholder="Separe as opções por vírgula. Ex: Azul, Vermelho, Verde"
                  rows={3}
                />
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isRequired"
                checked={formData.isRequired}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isRequired: !!checked }))}
              />
              <Label htmlFor="isRequired">Campo obrigatório</Label>
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                {editingId ? 'Atualizar' : 'Adicionar'} Campo
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancelar
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Campos Cadastrados</CardTitle>
        </CardHeader>
        <CardContent>
          {customFieldDefinitions.length === 0 ? (
            <p className="text-gray-500">Nenhum campo customizado cadastrado.</p>
          ) : (
            <div className="space-y-3">
              {customFieldDefinitions.map((field) => (
                <div key={field.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{field.fieldLabel}</span>
                      <span className="text-sm text-gray-500">({field.fieldName})</span>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {field.fieldType}
                      </span>
                      {field.isRequired && (
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                          Obrigatório
                        </span>
                      )}
                    </div>
                    {field.fieldOptions?.arrayOptions && (
                      <div className="text-sm text-gray-600 mt-1">
                        Opções: {field.fieldOptions.arrayOptions.join(', ')}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(field)}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(field.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}