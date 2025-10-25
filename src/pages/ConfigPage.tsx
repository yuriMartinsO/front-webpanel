import { ConfigForm } from '../components/forms/ConfigForm';

export const ConfigPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center md:text-left">Configurações Gerais</h2>
      </div>

      <ConfigForm />
    </div>
  );
};