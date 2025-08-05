"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { motion, AnimatePresence } from "motion/react";
import { ComingSoonModal } from "./ComingSoonModal";
import { toast } from "sonner@2.0.3";
import { 
  Table, 
  Columns, 
  BarChart3, 
  Calendar, 
  FileBarChart,
  Search, 
  Plus, 
  Filter, 
  SortAsc,
  MoreHorizontal,
  Star,
  Download,
  Settings,
  Users,
  Zap,
  Sparkles
} from "lucide-react";

interface BoardActionBarProps {
  currentView: 'table' | 'kanban' | 'gantt' | 'calendar' | 'charts';
  onViewChange: (view: 'table' | 'kanban' | 'gantt' | 'calendar' | 'charts') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilters: string[];
  onFiltersChange: (filters: string[]) => void;
  onAddItem: () => void;
  isMobile: boolean;
}

export function BoardActionBar({
  currentView,
  onViewChange,
  searchQuery,
  onSearchChange,
  activeFilters,
  onFiltersChange,
  onAddItem,
  isMobile
}: BoardActionBarProps) {
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [comingSoonFeature, setComingSoonFeature] = useState('');
  const [comingSoonDescription, setComingSoonDescription] = useState('');

  const views = [
    { 
      id: 'table', 
      label: 'Tabela', 
      icon: Table, 
      available: true,
      description: 'Visualização em tabela completa'
    },
    { 
      id: 'kanban', 
      label: 'Kanban', 
      icon: Columns, 
      available: false,
      description: 'Quadros visuais com arrastar e soltar'
    },
    { 
      id: 'gantt', 
      label: 'Gantt', 
      icon: BarChart3, 
      available: false,
      description: 'Cronograma e dependências'
    },
    { 
      id: 'calendar', 
      label: 'Calendário', 
      icon: Calendar, 
      available: false,
      description: 'Vista de calendário com deadlines'
    },
    { 
      id: 'charts', 
      label: 'Gráficos', 
      icon: FileBarChart, 
      available: false,
      description: 'Analytics e relatórios visuais'
    }
  ] as const;

  const handleViewChange = (viewId: string) => {
    const view = views.find(v => v.id === viewId);
    if (!view?.available) {
      setComingSoonFeature(view?.label || '');
      setComingSoonDescription(view?.description || '');
      setShowComingSoonModal(true);
      return;
    }
    onViewChange(viewId as typeof currentView);
  };

  const handleComingSoonAction = (feature: string, description?: string) => {
    setComingSoonFeature(feature);
    setComingSoonDescription(description || '');
    setShowComingSoonModal(true);
  };

  const handleQuickAction = (action: string) => {
    const actions = {
      filter: () => handleComingSoonAction('Filtros Avançados', 'Sistema completo de filtros com múltiplos critérios e salvamento de vistas personalizadas.'),
      sort: () => handleComingSoonAction('Ordenação Personalizada', 'Ordenação por múltiplas colunas e critérios customizados.'),
      export: () => handleComingSoonAction('Exportação de Dados', 'Exporte seus dados em formato Excel, PDF ou CSV com templates personalizados.'),
      automation: () => handleComingSoonAction('Automações', 'Configure regras automáticas para status, atribuições e notificações.'),
      share: () => handleComingSoonAction('Compartilhamento Avançado', 'Compartilhe boards com permissões granulares e links públicos.'),
      settings: () => handleComingSoonAction('Configurações do Board', 'Personalize colunas, cores, notificações e comportamentos do board.')
    };

    actions[action as keyof typeof actions]?.() || toast.info('Funcionalidade em desenvolvimento!');
  };

  if (isMobile) {
    return (
      <>
        <div className="fixed top-16 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-40 p-4">
          <div className="space-y-4">
            {/* Mobile Views */}
            <div className="flex space-x-2 overflow-x-auto">
              {views.map((view) => {
                const IconComponent = view.icon;
                const isActive = currentView === view.id;
                
                return (
                  <Button
                    key={view.id}
                    variant={isActive ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => handleViewChange(view.id)}
                    className={`flex-shrink-0 h-9 px-3 relative ${
                      isActive 
                        ? 'bg-[var(--monday-blue)] text-white border-[var(--monday-blue)]' 
                        : 'hover:bg-accent'
                    }`}
                    style={{ borderRadius: '8px' }}
                  >
                    <IconComponent className="w-4 h-4 mr-2" />
                    <span>{view.label}</span>
                    {!view.available && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--monday-yellow)] rounded-full flex items-center justify-center"
                      >
                        <Sparkles className="w-2 h-2 text-white" />
                      </motion.div>
                    )}
                  </Button>
                );
              })}
            </div>

            {/* Mobile Search & Actions */}
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-10 h-9"
                />
              </div>
              <Button
                onClick={onAddItem}
                size="sm"
                className="h-9 px-3 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <ComingSoonModal
          isOpen={showComingSoonModal}
          onClose={() => setShowComingSoonModal(false)}
          feature={comingSoonFeature}
          description={comingSoonDescription}
        />
      </>
    );
  }

  return (
    <>
      <div className="fixed top-16 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-40">
        <div className="px-6 py-4">
          <div className="max-w-screen-2xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Left: Views */}
              <div className="flex items-center space-x-1">
                {views.map((view) => {
                  const IconComponent = view.icon;
                  const isActive = currentView === view.id;
                  
                  return (
                    <motion.div
                      key={view.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        size="sm"
                        onClick={() => handleViewChange(view.id)}
                        className={`h-10 px-4 relative transition-all duration-200 ${
                          isActive 
                            ? 'bg-[var(--monday-blue)] text-white shadow-soft hover:bg-[var(--monday-blue)]/90' 
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                        }`}
                        style={{ borderRadius: '12px' }}
                      >
                        <IconComponent className="w-4 h-4 mr-2" />
                        <span className="font-medium">{view.label}</span>
                        
                        {/* Coming Soon Indicator */}
                        {!view.available && (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--monday-yellow)] rounded-full flex items-center justify-center"
                          >
                            <Sparkles className="w-2 h-2 text-white" />
                          </motion.div>
                        )}
                        
                        {/* Active Indicator */}
                        {isActive && (
                          <motion.div
                            layoutId="activeView"
                            className="absolute inset-0 bg-[var(--monday-blue)] rounded-[12px] -z-10"
                            transition={{ duration: 0.2 }}
                          />
                        )}
                      </Button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Center: Search */}
              <div className="flex-1 max-w-md mx-8">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar itens, pessoas, status..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-10 h-10 bg-accent/50 border-border/50 focus:bg-background"
                    style={{ borderRadius: '12px' }}
                  />
                  {searchQuery && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      <Badge variant="secondary" className="text-xs">
                        {searchQuery.length > 8 ? `${searchQuery.slice(0, 8)}...` : searchQuery}
                      </Badge>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center space-x-2">
                {/* Filters */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction('filter')}
                  className="h-10 px-4 relative"
                  style={{ borderRadius: '12px' }}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                  {activeFilters.length > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="ml-2 bg-[var(--monday-orange)] text-white"
                    >
                      {activeFilters.length}
                    </Badge>
                  )}
                </Button>

                {/* Sort */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction('sort')}
                  className="h-10 px-4"
                  style={{ borderRadius: '12px' }}
                >
                  <SortAsc className="w-4 h-4 mr-2" />
                  Ordenar
                </Button>

                {/* More Actions */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-10 px-4"
                      style={{ borderRadius: '12px' }}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem onClick={() => handleQuickAction('export')}>
                      <Download className="w-4 h-4 mr-2" />
                      Exportar dados
                      <Badge variant="secondary" className="ml-auto">
                        <Sparkles className="w-3 h-3" />
                      </Badge>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleQuickAction('automation')}>
                      <Zap className="w-4 h-4 mr-2" />
                      Automações
                      <Badge variant="secondary" className="ml-auto">
                        <Sparkles className="w-3 h-3" />
                      </Badge>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleQuickAction('share')}>
                      <Users className="w-4 h-4 mr-2" />
                      Compartilhar board
                      <Badge variant="secondary" className="ml-auto">
                        <Sparkles className="w-3 h-3" />
                      </Badge>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleQuickAction('settings')}>
                      <Settings className="w-4 h-4 mr-2" />
                      Configurações
                      <Badge variant="secondary" className="ml-auto">
                        <Sparkles className="w-3 h-3" />
                      </Badge>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Add Item */}
                <Button
                  onClick={onAddItem}
                  className="h-10 px-6 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white font-medium shadow-soft"
                  style={{ borderRadius: '12px' }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Item
                </Button>
              </div>
            </div>

            {/* Active Filters Display */}
            <AnimatePresence>
              {activeFilters.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="flex items-center space-x-2 mt-3 pt-3 border-t border-border"
                >
                  <span className="text-sm text-muted-foreground">Filtros ativos:</span>
                  {activeFilters.map((filter, index) => (
                    <motion.div
                      key={filter}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Badge 
                        variant="secondary" 
                        className="bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] border border-[var(--monday-blue)]/20"
                      >
                        {filter}
                        <button
                          onClick={() => onFiltersChange(activeFilters.filter(f => f !== filter))}
                          className="ml-2 hover:text-destructive"
                        >
                          ×
                        </button>
                      </Badge>
                    </motion.div>
                  ))}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onFiltersChange([])}
                    className="h-6 px-2 text-xs text-muted-foreground hover:text-destructive"
                  >
                    Limpar todos
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ComingSoonModal
        isOpen={showComingSoonModal}
        onClose={() => setShowComingSoonModal(false)}
        feature={comingSoonFeature}
        description={comingSoonDescription}
      />
    </>
  );
}