import { Package, Tag, Home, Settings, FileText, Download, Sliders } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'products', label: 'Produtos', icon: Package },
    { id: 'categories', label: 'Categorias', icon: Tag },
    { id: 'customfields', label: 'Campos', icon: Sliders },
    { id: 'config', label: 'Configurações', icon: Settings },
    { id: 'pages', label: 'Páginas', icon: FileText },
    { id: 'backup', label: 'Backup', icon: Download }
  ];

  return (
    <aside className="w-full md:w-64 bg-gray-50 border-b md:border-b-0 md:border-r border-gray-200 p-4">
      <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={cn(
                "flex-shrink-0 md:w-full justify-center md:justify-start px-4 md:px-3",
                activeTab === item.id && "bg-blue-600 text-white"
              )}
              onClick={() => onTabChange(item.id)}
            >
              <Icon className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">{item.label}</span>
            </Button>
          );
        })}
      </nav>
    </aside>
  );
};