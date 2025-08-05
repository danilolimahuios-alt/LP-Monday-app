"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardContent } from "./DashboardContent";
import { BoardTable } from "./board/BoardTable";
import { BoardActionBar } from "./board/BoardActionBar";
import { BoardDetailsPanel } from "./board/BoardDetailsPanel";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { CalendarPage } from "./pages/CalendarPage";
import { TeamPage } from "./pages/TeamPage";
import { MessagesPage } from "./pages/MessagesPage";
import { MobileDashboard } from "./MobileDashboard";
import { NewProjectModal } from "./NewProjectModal";
import { useAppData } from "./AppDataContext";
import { motion, AnimatePresence } from "motion/react";
import { BoardItem, BoardGroup, BoardColumn } from "./BoardScreen";

export type DashboardPage = 'dashboard' | 'boards' | 'analytics' | 'calendar' | 'team' | 'messages';

interface DashboardProps {
  onNavigateToBoard?: () => void;
}

export function Dashboard({ onNavigateToBoard }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState<DashboardPage>('dashboard');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  
  // Board specific states - start empty
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [currentView, setCurrentView] = useState<'table' | 'kanban' | 'gantt' | 'calendar' | 'charts'>('table');

  const { addBoard, boardsCount } = useAppData();

  // Empty initial data - will be populated when user creates content
  const [boardData] = useState({
    id: '1',
    title: 'Meu Primeiro Board',
    favorite: false,
    participants: [] // Start with empty participants
  });

  const [groups, setGroups] = useState<BoardGroup[]>([]); // Start empty
  const [columns, setColumns] = useState<BoardColumn[]>([]); // Start empty
  const [items, setItems] = useState<BoardItem[]>([]); // Start empty

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);

    // Check if mobile on mount and resize
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark(!isDark);
  };

  const handlePageChange = (page: DashboardPage) => {
    setCurrentPage(page);
    setSelectedItemId(null); // Close any open details panel
  };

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
    // Create default columns if they don't exist
    if (columns.length === 0) {
      const defaultColumns: BoardColumn[] = [
        { id: 'col-title', title: 'Item', type: 'text', width: 250, visible: true, order: 1 },
        { id: 'col-status', title: 'Status', type: 'status', width: 140, visible: true, order: 2 },
        { id: 'col-person', title: 'Pessoa', type: 'person', width: 120, visible: true, order: 3 },
        { id: 'col-date', title: 'Data', type: 'date', width: 120, visible: true, order: 4 },
        { id: 'col-priority', title: 'Prioridade', type: 'tags', width: 120, visible: true, order: 5 },
        { id: 'col-files', title: 'Arquivos', type: 'files', width: 80, visible: true, order: 6 },
      ];
      setColumns(defaultColumns);
    }

    // Create default group if it doesn't exist
    if (groups.length === 0) {
      const defaultGroup: BoardGroup = {
        id: 'group-1',
        title: 'Tarefas',
        color: 'var(--monday-blue)',
        collapsed: false,
        order: 1
      };
      setGroups([defaultGroup]);
    }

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
      groupId: groupId || 'group-1',
      order: items.filter(item => item.groupId === (groupId || 'group-1')).length + 1
    };
    
    setItems(prevItems => [...prevItems, newItem]);
  };

  const handleCreateFirstBoard = () => {
    // Initialize with basic structure when coming from dashboard
    const defaultGroup: BoardGroup = {
      id: 'group-1',
      title: 'Minhas Tarefas',
      color: 'var(--monday-blue)',
      collapsed: false,
      order: 1
    };

    const defaultColumns: BoardColumn[] = [
      { id: 'col-title', title: 'Item', type: 'text', width: 250, visible: true, order: 1 },
      { id: 'col-status', title: 'Status', type: 'status', width: 140, visible: true, order: 2 },
      { id: 'col-person', title: 'Pessoa', type: 'person', width: 120, visible: true, order: 3 },
      { id: 'col-date', title: 'Data', type: 'date', width: 120, visible: true, order: 4 },
      { id: 'col-priority', title: 'Prioridade', type: 'tags', width: 120, visible: true, order: 5 },
      { id: 'col-files', title: 'Arquivos', type: 'files', width: 80, visible: true, order: 6 },
    ];

    // Create board in context if none exists
    if (boardsCount === 0) {
      addBoard({
        name: 'Meu Primeiro Board'
      });
    }

    setGroups([defaultGroup]);
    setColumns(defaultColumns);
    setCurrentPage('boards');
  };

  const handleNewProject = () => {
    setShowNewProjectModal(true);
  };

  const handleProjectCreated = (project: any) => {
    // Project creation automatically updates the context and shows toast
    // Optionally navigate to boards page to start working
    setCurrentPage('boards');
    setShowNewProjectModal(false);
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

  const sidebarWidth = isSidebarExpanded ? 240 : 80;

  // Render mobile version for screens < 768px
  if (isMobile) {
    return <MobileDashboard isDark={isDark} onThemeToggle={toggleTheme} onNavigateToBoard={onNavigateToBoard} />;
  }

  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardContent 
            sidebarWidth={sidebarWidth} 
            onNavigateToBoard={handleCreateFirstBoard} 
          />
        );
      
      case 'boards':
        return (
          <div className="min-h-screen bg-background">
            {/* Board Action Bar */}
            <BoardActionBar
              currentView={currentView}
              onViewChange={setCurrentView}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeFilters={activeFilters}
              onFiltersChange={setActiveFilters}
              onAddItem={() => handleAddItem(groups[0]?.id || 'group-1')}
              isMobile={false}
            />
            
            {/* Board Content */}
            <BoardTable
              groups={groups}
              columns={columns}
              items={filteredItems}
              onItemSelect={handleItemSelect}
              onItemUpdate={handleItemUpdate}
              onGroupToggle={handleGroupToggle}
              onAddItem={handleAddItem}
              boardData={boardData}
              isMobile={false}
              currentView={currentView}
              sidebarWidth={sidebarWidth}
            />
            
            {/* Details Panel */}
            <BoardDetailsPanel
              isOpen={selectedItemId !== null}
              onClose={() => setSelectedItemId(null)}
              item={selectedItemId ? items.find(item => item.id === selectedItemId) || null : null}
              onItemUpdate={handleItemUpdate}
              boardData={boardData}
              isMobile={false}
            />
          </div>
        );
      
      case 'analytics':
        return <AnalyticsPage sidebarWidth={sidebarWidth} />;
      
      case 'calendar':
        return <CalendarPage sidebarWidth={sidebarWidth} />;
      
      case 'team':
        return <TeamPage sidebarWidth={sidebarWidth} />;
      
      case 'messages':
        return <MessagesPage sidebarWidth={sidebarWidth} />;
      
      default:
        return <DashboardContent sidebarWidth={sidebarWidth} onNavigateToBoard={handleCreateFirstBoard} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isExpanded={isSidebarExpanded}
        onToggle={toggleSidebar}
        isDark={isDark}
        onThemeToggle={toggleTheme}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onNewProject={handleNewProject}
      />
      
      <DashboardHeader sidebarWidth={sidebarWidth} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen"
        >
          {renderPageContent()}
        </motion.div>
      </AnimatePresence>

      {/* New Project Modal */}
      <NewProjectModal
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        onProjectCreated={handleProjectCreated}
      />
    </div>
  );
}