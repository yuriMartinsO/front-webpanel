import React from 'react';
import { CustomFieldDefinitionsForm } from '../components/forms/CustomFieldDefinitionsForm';

export function CustomFieldsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campos Customizados</h1>
          <p className="text-gray-600">
            Gerencie campos personalizados para produtos
          </p>
        </div>
      </div>

      <CustomFieldDefinitionsForm />
    </div>
  );
}