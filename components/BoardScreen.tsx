"use client";

import { useState, useEffect } from "react";
import { BoardHeader } from "./board/BoardHeader";
import { BoardActionBar } from "./board/BoardActionBar";
import { BoardTable } from "./board/BoardTable";
import { BoardDetailsPanel } from "./board/BoardDetailsPanel";
import { motion } from "motion/react";

interface BoardScreenProps {
  onBackToDashboard: () => void;
}

export interface BoardItem {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'done' | 'stuck';
  assignee: string[];
  dueDate: string | null;
  priority: 'low' | 'medium' | 'high' | 'critical';
  tags: string[];
  completed: boolean;
  files: number;
  description?: string;
  comments?: number;
  groupId: string;
  parentId?: string;
  order: number;
}

export interface BoardGroup {
  id: string;
  title: string;
  color: string;
  collapsed: boolean;
  order: number;
}

export interface BoardColumn {
  id: string;
  title: string;
  type: 'status' | 'person' | 'date' | 'text' | 'numbers' | 'tags' | 'checkbox' | 'files';
  width: number;
  visible: boolean;
  order: number;
}

export type ViewType = 'table' | 'kanban' | 'gantt' | 'calendar' | 'charts';

export function BoardScreen({ onBackToDashboard }: BoardScreenProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('table');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  // Sample data
  const [boardData] = useState({
    id: '1',
    title: 'Projeto Marketing Digital',
    favorite: false,
    participants: [
      { id: '1', name: 'Ana Silva', avatar: '', email: 'ana@example.com' },
      { id: '2', name: 'João Doe', avatar: '', email: 'joao@example.com' },
      { id: '3', name: 'Maria Rosa', avatar: '', email: 'maria@example.com' },
      { id: '4', name: 'Lucas Santos', avatar: '', email: 'lucas@example.com' },
    ]
  });

  const [groups, setGroups] = useState<BoardGroup[]>([
    { id: 'group-1', title: 'Esta Semana', color: 'var(--monday-blue)', collapsed: false, order: 1 },
    { id: 'group-2', title: 'Próxima Semana', color: 'var(--monday-green)', collapsed: false, order: 2 },
    { id: 'group-3', title: 'Concluídos', color: 'var(--monday-purple)', collapsed: false, order: 3 },
  ]);

  const [columns, setColumns] = useState<BoardColumn[]>([
    { id: 'col-title', title: 'Item', type: 'text', width: 250, visible: true, order: 1 },
    { id: 'col-status', title: 'Status', type: 'status', width: 140, visible: true, order: 2 },
    { id: 'col-person', title: 'Pessoa', type: 'person', width: 120, visible: true, order: 3 },
    { id: 'col-date', title: 'Data', type: 'date', width: 120, visible: true, order: 4 },
    { id: 'col-priority', title: 'Prioridade', type: 'tags', width: 120, visible: true, order: 5 },
    { id: 'col-files', title: 'Arquivos', type: 'files', width: 80, visible: true, order: 6 },
  ]);

  const [items, setItems] = useState<BoardItem[]>([
    {
      id: 'item-1',
      title: 'Criar campanha para redes sociais',
      status: 'in-progress',
      assignee: ['1', '2'],
      dueDate: '2024-08-10',
      priority: 'high',
      tags: ['Marketing', 'Social Media'],
      completed: false,
      files: 3,
      description: 'Desenvolver campanha completa para Instagram e Facebook com foco em conversão.',
      comments: 5,
      groupId: 'group-1',
      order: 1
    },
    {
      id: 'item-2',
      title: 'Análise de concorrência',
      status: 'pending',
      assignee: ['3'],
      dueDate: '2024-08-15',
      priority: 'medium',
      tags: ['Pesquisa'],
      completed: false,
      files: 1,
      description: 'Fazer análise detalhada dos principais concorrentes no mercado.',
      comments: 2,
      groupId: 'group-1',
      order: 2
    },
    {
      id: 'item-3',
      title: 'Revisão do material gráfico',
      status: 'done',
      assignee: ['4'],
      dueDate: '2024-08-08',
      priority: 'low',
      tags: ['Design'],
      completed: true,
      files: 8,
      description: 'Revisão final de todos os materiais gráficos da campanha.',
      comments: 12,
      groupId: 'group-3',
      order: 1
    },
    {
      id: 'item-4',
      title: 'Setup de automação de e-mail',
      status: 'pending',
      assignee: ['1'],
      dueDate: '2024-08-20',
      priority: 'high',
      tags: ['Automação', 'E-mail'],
      completed: false,
      files: 0,
      description: 'Configurar fluxos de automação para nutrição de leads.',
      comments: 1,
      groupId: 'group-2',
      order: 1
    },
    {
      id: 'item-5',
      title: 'Teste A/B das landing pages',
      status: 'in-progress',
      assignee: ['2', '3'],
      dueDate: '2024-08-18',
      priority: 'critical',
      tags: ['Teste', 'Conversão'],
      completed: false,
      files: 2,
      description: 'Executar testes A/B para otimizar conversão das landing pages.',
      comments: 8,
      groupId: 'group-2',
      order: 2
    }
  ]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleItemSelect = (itemId: string | null) => {
    setSelectedItemId(itemId);
  };

  const handleItemUpdate = (itemId: string, updates: Partial<BoardItem>) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, ...updates } : item
      )
    );
  };

  const handleGroupToggle = (groupId: string) => {
    setGroups(prevGroups =>
      prevGroups.map(group =>
        group.id === groupId ? { ...group, collapsed: !group.collapsed } : group
      )
    );
  };

  const handleAddItem = (groupId: string) => {
    const newItem: BoardItem = {
      id: `item-${Date.now()}`,
      title: 'Nova tarefa',
      status: 'pending',
      assignee: [],
      dueDate: null,
      priority: 'medium',
      tags: [],
      completed: false,
      files: 0,
      groupId,
      order: items.filter(item => item.groupId === groupId).length + 1
    };
    
    setItems(prevItems => [...prevItems, newItem]);
  };

  const filteredItems = items.filter(item => {
    // Apply search filter
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Apply active filters
    if (activeFilters.length > 0) {
      return activeFilters.some(filter => 
        item.status === filter || 
        item.priority === filter ||
        item.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase()))
      );
    }
    
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Board Header */}
      <BoardHeader
        boardData={boardData}
        onBackToDashboard={onBackToDashboard}
        isMobile={isMobile}
      />
      
      {/* Action Bar */}
      <BoardActionBar
        currentView={currentView}
        onViewChange={setCurrentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilters={activeFilters}
        onFiltersChange={setActiveFilters}
        onAddItem={() => handleAddItem(groups[0]?.id || 'group-1')}
        isMobile={isMobile}
      />
      
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1"
      >
        {currentView === 'table' ? (
          <BoardTable
            groups={groups}
            columns={columns}
            items={filteredItems}
            onItemSelect={handleItemSelect}
            onItemUpdate={handleItemUpdate}
            onGroupToggle={handleGroupToggle}
            onAddItem={handleAddItem}
            boardData={boardData}
            isMobile={isMobile}
          />
        ) : (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                Visualização {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
              </h3>
              <p className="text-sm text-muted-foreground">
                Esta visualização será implementada em breve
              </p>
            </div>
          </div>
        )}
      </motion.div>
      
      {/* Details Panel */}
      <BoardDetailsPanel
        isOpen={selectedItemId !== null}
        onClose={() => setSelectedItemId(null)}
        item={selectedItemId ? items.find(item => item.id === selectedItemId) || null : null}
        onItemUpdate={handleItemUpdate}
        boardData={boardData}
        isMobile={isMobile}
      />
    </div>
  );
}