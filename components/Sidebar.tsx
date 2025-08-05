"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { useAppData } from "./AppDataContext";
import { 
  ChevronLeft,
  ChevronRight,
  Home,
  Folder,
  BarChart3,
  Calendar,
  Users,
  MessageSquare,
  Plus,
  Settings,
  Moon,
  Sun,
  Zap,
  Target,
  Sparkles
} from "lucide-react";
import { DashboardPage } from "./Dashboard";

interface SidebarProps {
  isExpanded: boolean;
  onToggle: () => void;
  isDark: boolean;
  onThemeToggle: () => void;
  currentPage: DashboardPage;
  onPageChange: (page: DashboardPage) => void;
  onNewProject: () => void;
}

export function Sidebar({
  isExpanded,
  onToggle,
  isDark,
  onThemeToggle,
  currentPage,
  onPageChange,
  onNewProject
}: SidebarProps) {
  const { projectsCount, boardsCount, teamCount, messagesCount, hasAnyData } = useAppData();
  
  const menuItems = [
    {
      id: 'dashboard' as const,
      label: 'Dashboard',
      icon: Home,
      page: 'dashboard' as DashboardPage,
      count: null
    },
    {
      id: 'boards',
      label: 'Boards',
      icon: Folder,
      page: 'boards' as DashboardPage,
      count: boardsCount
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      page: 'analytics' as DashboardPage,
      count: null
    },
    {
      id: 'calendar',
      label: 'Calendário',
      icon: Calendar,
      page: 'calendar' as DashboardPage,
      count: null
    },
    {
      id: 'team',
      label: 'Equipe',
      icon: Users,
      page: 'team' as DashboardPage,
      count: teamCount
    },
    {
      id: 'messages',
      label: 'Mensagens',
      icon: MessageSquare,
      page: 'messages' as DashboardPage,
      count: messagesCount
    }
  ];

  return (
    <motion.div
      initial={{ width: isExpanded ? 240 : 80 }}
      animate={{ width: isExpanded ? 240 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border z-20 flex flex-col shadow-soft"
    >
      {/* Header */}
      <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="expanded-header"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-lg text-sidebar-foreground truncate">
                  Monday Clone
                </h2>
                <p className="text-xs text-sidebar-foreground/60 truncate">
                  Workspace
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed-header"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="ml-auto w-6 h-6 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isExpanded ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {/* New Project Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Button
              onClick={onNewProject}
              className={`w-full justify-start h-10 bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-all duration-200 ${
                !isExpanded ? 'px-0' : ''
              }`}
            >
              <Plus className="w-4 h-4" />
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="ml-2 truncate"
                  >
                    Novo Projeto
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>

          <Separator className="my-4" />

          {/* Menu Items */}
          {menuItems.map((item, index) => {
            const isActive = currentPage === item.page;
            const showCount = item.count !== null && (item.count > 0 || hasAnyData());
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Button
                  variant={isActive ? "default" : "ghost"}
                  onClick={() => onPageChange(item.page)}
                  className={`w-full justify-start h-10 ${
                    !isExpanded ? 'px-0' : ''
                  } ${
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                      : 'text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent'
                  } transition-all duration-200`}
                >
                  <item.icon className="w-4 h-4" />
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="ml-2 flex-1 flex items-center justify-between min-w-0"
                      >
                        <span className="truncate">{item.label}</span>
                        {showCount && (
                          <Badge 
                            variant="secondary" 
                            className={`ml-2 text-xs ${
                              isActive ? 'bg-sidebar-primary text-sidebar-primary-foreground' : ''
                            }`}
                          >
                            {item.count}
                          </Badge>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Getting Started Tip (only shown when no data) */}
      <AnimatePresence>
        {isExpanded && !hasAnyData() && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-3 mx-3 mb-4 bg-gradient-to-r from-[var(--monday-yellow)]/10 to-[var(--monday-orange)]/10 rounded-lg border border-[var(--monday-yellow)]/20"
          >
            <div className="flex items-start space-x-2">
              <Sparkles className="w-4 h-4 text-[var(--monday-yellow)] mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-medium text-sidebar-foreground mb-1">
                  Comece aqui! ✨
                </h4>
                <p className="text-xs text-sidebar-foreground/60 leading-relaxed">
                  Crie seu primeiro projeto para desbloquear todas as funcionalidades.
                </p>
                <Button
                  size="sm"
                  onClick={onNewProject}
                  className="mt-2 h-7 text-xs bg-[var(--monday-yellow)] text-black hover:bg-[var(--monday-yellow)]/90"
                >
                  <Target className="w-3 h-3 mr-1" />
                  Criar Projeto
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border">
        {isExpanded ? (
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onThemeToggle}
              className="w-full justify-start h-8 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="ml-2 text-xs">
                {isDark ? 'Modo Claro' : 'Modo Escuro'}
              </span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start h-8 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <Settings className="w-4 h-4" />
              <span className="ml-2 text-xs">Configurações</span>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onThemeToggle}
              className="w-8 h-8 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {isDark ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <Settings className="w-3 h-3" />
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}