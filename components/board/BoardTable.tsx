"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { StatusColumn } from "./columns/StatusColumn";
import { PersonColumn } from "./columns/PersonColumn";
import { DateColumn } from "./columns/DateColumn";
import { TagsColumn } from "./columns/TagsColumn";
import { FilesColumn } from "./columns/FilesColumn";
import { ComingSoonCard } from "./ComingSoonCard";
import { 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  MoreHorizontal,
  GripVertical,
  Calendar,
  MessageSquare,
  Paperclip,
  FileText,
  Users,
  Target,
  Sparkles,
  ArrowRight,
  Zap
} from "lucide-react";
import { BoardItem, BoardGroup, BoardColumn } from "../BoardScreen";

interface BoardTableProps {
  groups: BoardGroup[];
  columns: BoardColumn[];
  items: BoardItem[];
  onItemSelect: (itemId: string | null) => void;
  onItemUpdate: (itemId: string, updates: Partial<BoardItem>) => void;
  onGroupToggle: (groupId: string) => void;
  onAddItem: (groupId: string) => void;
  boardData: any;
  isMobile: boolean;
  currentView: 'table' | 'kanban' | 'gantt' | 'calendar' | 'charts';
  sidebarWidth: number;
}

export function BoardTable({
  groups,
  columns,
  items,
  onItemSelect,
  onItemUpdate,
  onGroupToggle,
  onAddItem,
  boardData,
  isMobile,
  currentView,
  sidebarWidth
}: BoardTableProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [editingCell, setEditingCell] = useState<{ itemId: string; columnId: string } | null>(null);

  // Show coming soon card for non-table views
  if (currentView !== 'table') {
    return (
      <ComingSoonCard 
        viewType={currentView as 'kanban' | 'gantt' | 'calendar' | 'charts'} 
        sidebarWidth={sidebarWidth}
      />
    );
  }

  const getItemsByGroup = (groupId: string) => {
    return items.filter(item => item.groupId === groupId).sort((a, b) => a.order - b.order);
  };

  const handleItemEdit = (itemId: string, columnId: string, value: any) => {
    const updates: Partial<BoardItem> = {};
    
    switch (columnId) {
      case 'col-title':
        updates.title = value;
        break;
      case 'col-status':
        updates.status = value;
        break;
      case 'col-person':
        updates.assignee = value;
        break;
      case 'col-date':
        updates.dueDate = value;
        break;
      case 'col-priority':
        updates.priority = value;
        break;
      default:
        break;
    }
    
    onItemUpdate(itemId, updates);
    setEditingCell(null);
  };

  const handleCheckboxChange = (itemId: string, checked: boolean) => {
    onItemUpdate(itemId, { completed: checked });
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'var(--monday-pink)';
      case 'high': return 'var(--monday-orange)';
      case 'medium': return 'var(--monday-yellow)';
      case 'low': return 'var(--monday-green)';
      default: return 'var(--monday-blue)';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'var(--monday-green)';
      case 'in-progress': return 'var(--monday-blue)';
      case 'stuck': return 'var(--monday-orange)';
      case 'pending': return 'var(--monday-yellow)';
      default: return 'var(--monday-blue)';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'done': return 'Concluído';
      case 'in-progress': return 'Em Andamento';
      case 'stuck': return 'Travado';
      case 'pending': return 'Pendente';
      default: return status;
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'critical': return 'Crítico';
      case 'high': return 'Alto';
      case 'medium': return 'Médio';
      case 'low': return 'Baixo';
      default: return priority;
    }
  };

  // Empty State Component
  const EmptyBoardState = () => (
    <div 
      className="pt-36 pb-8 min-h-screen bg-background"
      style={{ marginLeft: isMobile ? '0' : `${sidebarWidth}px` }}
    >
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Card className="p-12 max-w-2xl mx-auto border-border/50 shadow-soft-lg">
            <CardContent className="space-y-8">
              {/* Header with Icon */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 mx-auto rounded-[24px] flex items-center justify-center bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] shadow-soft">
                    <FileText className="w-12 h-12 text-white" />
                  </div>
                  
                  {/* Floating elements */}
                  <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute -top-2 -right-2 text-4xl"
                  >
                    ✨
                  </motion.div>
                  <motion.div
                    animate={{ y: [10, -10, 10] }}
                    transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
                    className="absolute -bottom-2 -left-2 text-3xl"
                  >
                    🚀
                  </motion.div>
                </div>

                <div className="space-y-4">
                  <h1 className="text-3xl font-bold text-foreground">
                    Seu primeiro board está vazio
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-md mx-auto">
                    Comece adicionando grupos e tarefas para organizar seu trabalho de forma visual e eficiente.
                  </p>
                </div>
              </motion.div>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  O que você pode fazer:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { icon: Target, text: "Organizar tarefas por status", color: "var(--monday-green)" },
                    { icon: Users, text: "Atribuir responsáveis", color: "var(--monday-blue)" },
                    { icon: Calendar, text: "Definir prazos", color: "var(--monday-orange)" },
                    { icon: Paperclip, text: "Anexar arquivos", color: "var(--monday-purple)" }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      className="flex items-center space-x-3 p-3 bg-accent/30 rounded-lg"
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${feature.color}20` }}
                      >
                        <feature.icon className="w-4 h-4" style={{ color: feature.color }} />
                      </div>
                      <span className="text-sm font-medium">{feature.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* CTA Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="space-y-6 pt-4"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground flex items-center justify-center space-x-2">
                    <Sparkles className="w-5 h-5 text-[var(--monday-yellow)]" />
                    <span>Pronto para começar?</span>
                  </h3>
                  <p className="text-muted-foreground">
                    Crie sua primeira tarefa e comece a organizar seu trabalho.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 space-x-0 sm:space-x-3 max-w-md mx-auto">
                  <Button 
                    onClick={() => onAddItem('group-1')}
                    className="flex-1 bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white font-semibold h-12 px-8 shadow-soft"
                    style={{ borderRadius: '12px' }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Primeira Tarefa
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="flex-1 h-12 px-6"
                    style={{ borderRadius: '12px' }}
                    onClick={() => {
                      // Create a few example items
                      onAddItem('group-1');
                      setTimeout(() => onAddItem('group-1'), 100);
                      setTimeout(() => onAddItem('group-1'), 200);
                    }}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Exemplo Rápido
                  </Button>
                </div>
              </motion.div>

              {/* Help Text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="flex items-center justify-center space-x-2 text-sm text-muted-foreground pt-4 border-t border-border"
              >
                <FileText className="w-4 h-4" />
                <span>Após criar tarefas, você pode organizá-las em grupos e personalizar colunas</span>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );

  // Show empty state if no groups or items
  if (groups.length === 0 && items.length === 0) {
    return <EmptyBoardState />;
  }

  if (isMobile) {
    return (
      <div className="pt-40 px-4 pb-8">
        <div className="space-y-6">
          {groups.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto bg-muted/50 rounded-full flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-muted-foreground/50" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Nenhum grupo ainda</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Crie grupos para organizar suas tarefas
              </p>
              <Button onClick={() => onAddItem('group-1')}>
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeiro Grupo
              </Button>
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = getItemsByGroup(group.id);
              
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Group Header */}
                  <div
                    className="flex items-center justify-between p-4 rounded-[16px] cursor-pointer"
                    style={{ backgroundColor: `${group.color}15` }}
                    onClick={() => onGroupToggle(group.id)}
                  >
                    <div className="flex items-center space-x-3">
                      {group.collapsed ? (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: group.color }}
                      />
                      <h3 className="font-semibold">{group.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {groupItems.length}
                      </Badge>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddItem(group.id);
                      }}
                      className="w-8 h-8"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Group Items */}
                  <AnimatePresence>
                    {!group.collapsed && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3"
                      >
                        {groupItems.length === 0 ? (
                          <div className="text-center py-8 bg-accent/30 rounded-lg border-2 border-dashed border-border">
                            <Plus className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                            <p className="text-sm text-muted-foreground mb-4">
                              Nenhuma tarefa neste grupo
                            </p>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => onAddItem(group.id)}
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Adicionar Tarefa
                            </Button>
                          </div>
                        ) : (
                          groupItems.map((item, index) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="bg-card border border-border rounded-[16px] p-4 space-y-4 cursor-pointer hover:shadow-soft transition-all duration-200"
                              onClick={() => onItemSelect(item.id)}
                            >
                              {/* Header: Title + Checkbox */}
                              <div className="flex items-start space-x-3">
                                <Checkbox
                                  checked={item.completed}
                                  onCheckedChange={(checked) => handleCheckboxChange(item.id, !!checked)}
                                  className="mt-1"
                                />
                                <div className="flex-1 min-w-0">
                                  <h4 className={`font-medium text-base ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                    {item.title}
                                  </h4>
                                </div>
                              </div>

                              {/* Status */}
                              <div className="flex items-center space-x-2">
                                <span className="text-sm text-muted-foreground w-16">Status:</span>
                                <Badge
                                  variant="secondary"
                                  className="text-white font-medium px-3 py-1"
                                  style={{ backgroundColor: getStatusColor(item.status) }}
                                >
                                  {getStatusLabel(item.status)}
                                </Badge>
                              </div>

                              {/* Assignee */}
                              {item.assignee.length > 0 && (
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm text-muted-foreground w-16">Pessoa:</span>
                                  <div className="flex -space-x-2">
                                    {item.assignee.slice(0, 3).map((personId) => {
                                      const person = boardData.participants.find((p: any) => p.id === personId);
                                      return person ? (
                                        <Avatar key={person.id} className="w-8 h-8 border-2 border-background">
                                          <AvatarImage src={person.avatar} />
                                          <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                                            {getInitials(person.name)}
                                          </AvatarFallback>
                                        </Avatar>
                                      ) : null;
                                    })}
                                    {item.assignee.length > 3 && (
                                      <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                                        <span className="text-xs font-medium text-muted-foreground">
                                          +{item.assignee.length - 3}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Date */}
                              {item.dueDate && (
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm text-muted-foreground w-16">Data:</span>
                                  <div className="flex items-center space-x-2 px-3 py-1 bg-accent rounded-lg">
                                    <Calendar className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      {new Date(item.dueDate).toLocaleDateString('pt-BR')}
                                    </span>
                                  </div>
                                </div>
                              )}

                              {/* Priority */}
                              <div className="flex items-center space-x-2">
                                <span className="text-sm text-muted-foreground w-16">Prioridade:</span>
                                <Badge
                                  variant="outline"
                                  className="font-medium border-2"
                                  style={{ 
                                    borderColor: getPriorityColor(item.priority),
                                    color: getPriorityColor(item.priority)
                                  }}
                                >
                                  {getPriorityLabel(item.priority)}
                                </Badge>
                              </div>

                              {/* Tags */}
                              {item.tags.length > 0 && (
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm text-muted-foreground w-16">Tags:</span>
                                  <div className="flex flex-wrap gap-1">
                                    {item.tags.map((tag, tagIndex) => (
                                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Footer: Files + Comments */}
                              <div className="flex items-center justify-between pt-2 border-t border-border">
                                <div className="flex items-center space-x-4">
                                  {item.files > 0 && (
                                    <div className="flex items-center space-x-1 text-muted-foreground">
                                      <Paperclip className="w-4 h-4" />
                                      <span className="text-sm">{item.files}</span>
                                    </div>
                                  )}
                                  {item.comments && item.comments > 0 && (
                                    <div className="flex items-center space-x-1 text-muted-foreground">
                                      <MessageSquare className="w-4 h-4" />
                                      <span className="text-sm">{item.comments}</span>
                                    </div>
                                  )}
                                </div>
                                
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="w-8 h-8">
                                      <MoreHorizontal className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>Editar</DropdownMenuItem>
                                    <DropdownMenuItem>Duplicar</DropdownMenuItem>
                                    <DropdownMenuItem>Arquivar</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Excluir</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </motion.div>
                          ))
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // Desktop Table Version
  return (
    <div className="pt-36 pb-8">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="bg-background border border-border rounded-[16px] overflow-hidden shadow-soft">
          {/* Table Header */}
          <div className="bg-gray-light dark:bg-muted border-b border-border">
            <div className="grid grid-cols-12 gap-4 p-4 min-h-[56px] items-center">
              <div className="col-span-1 flex items-center justify-center">
                <Checkbox className="w-4 h-4" />
              </div>
              <div className="col-span-3 font-semibold text-sm text-muted-foreground">ITEM</div>
              <div className="col-span-2 font-semibold text-sm text-muted-foreground">STATUS</div>
              <div className="col-span-2 font-semibold text-sm text-muted-foreground">PESSOA</div>
              <div className="col-span-1 font-semibold text-sm text-muted-foreground">DATA</div>
              <div className="col-span-2 font-semibold text-sm text-muted-foreground">PRIORIDADE</div>
              <div className="col-span-1 font-semibold text-sm text-muted-foreground text-center">ARQUIVOS</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-border">
            {groups.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 mx-auto bg-muted/50 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Nenhum grupo criado</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Crie grupos para organizar suas tarefas em categorias
                </p>
                <Button onClick={() => onAddItem('group-1')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Primeiro Grupo
                </Button>
              </div>
            ) : (
              groups.map((group, groupIndex) => {
                const groupItems = getItemsByGroup(group.id);
                
                return (
                  <div key={group.id}>
                    {/* Group Header */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: groupIndex * 0.1 }}
                      className="bg-card hover:bg-accent/50 transition-colors duration-200 cursor-pointer"
                      onClick={() => onGroupToggle(group.id)}
                    >
                      <div className="grid grid-cols-12 gap-4 p-4 items-center">
                        <div className="col-span-12 flex items-center space-x-3">
                          {group.collapsed ? (
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground" />
                          )}
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: group.color }}
                          />
                          <h3 className="font-semibold text-lg">{group.title}</h3>
                          <Badge variant="secondary" className="ml-2">
                            {groupItems.length} {groupItems.length === 1 ? 'item' : 'itens'}
                          </Badge>
                          
                          <div className="flex-1" />
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddItem(group.id);
                            }}
                            className="h-8 px-3 text-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10"
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Adicionar Item
                          </Button>
                        </div>
                      </div>
                    </motion.div>

                    {/* Group Items */}
                    <AnimatePresence>
                      {!group.collapsed && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {groupItems.length === 0 ? (
                            <div className="p-8 text-center bg-accent/20">
                              <Plus className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                              <p className="text-sm text-muted-foreground mb-4">
                                Nenhuma tarefa neste grupo
                              </p>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onAddItem(group.id)}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Adicionar Primeira Tarefa
                              </Button>
                            </div>
                          ) : (
                            groupItems.map((item, itemIndex) => (
                              <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className={`grid grid-cols-12 gap-4 p-4 min-h-[64px] items-center cursor-pointer hover:bg-accent/50 transition-all duration-200 group ${
                                  itemIndex % 2 === 0 ? 'bg-background' : 'bg-gray-light/50 dark:bg-muted/30'
                                }`}
                                onClick={() => onItemSelect(item.id)}
                              >
                                {/* Drag Handle + Checkbox */}
                                <div className="col-span-1 flex items-center space-x-2">
                                  <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
                                  <Checkbox
                                    checked={item.completed}
                                    onCheckedChange={(checked) => handleCheckboxChange(item.id, !!checked)}
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                </div>

                                {/* Title */}
                                <div className="col-span-3">
                                  {editingCell?.itemId === item.id && editingCell?.columnId === 'col-title' ? (
                                    <Input
                                      value={item.title}
                                      onChange={(e) => handleItemEdit(item.id, 'col-title', e.target.value)}
                                      onBlur={() => setEditingCell(null)}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          setEditingCell(null);
                                        }
                                      }}
                                      className="h-8 text-sm"
                                      autoFocus
                                    />
                                  ) : (
                                    <div
                                      className={`font-medium hover:bg-accent/50 rounded-lg p-2 -m-2 transition-colors ${
                                        item.completed ? 'line-through text-muted-foreground' : ''
                                      }`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingCell({ itemId: item.id, columnId: 'col-title' });
                                      }}
                                    >
                                      {item.title}
                                    </div>
                                  )}
                                </div>

                                {/* Status */}
                                <div className="col-span-2">
                                  <StatusColumn
                                    value={item.status}
                                    onChange={(value) => handleItemEdit(item.id, 'col-status', value)}
                                    color={getStatusColor(item.status)}
                                    label={getStatusLabel(item.status)}
                                  />
                                </div>

                                {/* Person */}
                                <div className="col-span-2">
                                  <PersonColumn
                                    value={item.assignee}
                                    participants={boardData.participants}
                                    onChange={(value) => handleItemEdit(item.id, 'col-person', value)}
                                  />
                                </div>

                                {/* Date */}
                                <div className="col-span-1">
                                  <DateColumn
                                    value={item.dueDate}
                                    onChange={(value) => handleItemEdit(item.id, 'col-date', value)}
                                  />
                                </div>

                                {/* Priority */}
                                <div className="col-span-2">
                                  <div className="flex items-center space-x-2">
                                    <Badge
                                      variant="outline"
                                      className="font-medium border-2 cursor-pointer hover:scale-105 transition-transform"
                                      style={{ 
                                        borderColor: getPriorityColor(item.priority),
                                        color: getPriorityColor(item.priority)
                                      }}
                                    >
                                      {getPriorityLabel(item.priority)}
                                    </Badge>
                                    {item.tags.length > 0 && (
                                      <div className="flex space-x-1">
                                        {item.tags.slice(0, 2).map((tag, tagIndex) => (
                                          <Badge key={tagIndex} variant="secondary" className="text-xs">
                                            {tag}
                                          </Badge>
                                        ))}
                                        {item.tags.length > 2 && (
                                          <Badge variant="secondary" className="text-xs">
                                            +{item.tags.length - 2}
                                          </Badge>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Files */}
                                <div className="col-span-1 text-center">
                                  <FilesColumn
                                    value={item.files}
                                    onChange={(value) => handleItemEdit(item.id, 'col-files', value)}
                                  />
                                </div>

                                {/* Row Actions */}
                                <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="icon" className="w-8 h-8">
                                        <MoreHorizontal className="w-4 h-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem>Editar item</DropdownMenuItem>
                                      <DropdownMenuItem>Adicionar subitem</DropdownMenuItem>
                                      <DropdownMenuItem>Duplicar</DropdownMenuItem>
                                      <DropdownMenuItem>Arquivar</DropdownMenuItem>
                                      <DropdownMenuItem className="text-destructive">Excluir</DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                              </motion.div>
                            ))
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}