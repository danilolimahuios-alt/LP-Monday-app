"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { motion } from "motion/react";
import { useAppData } from "./AppDataContext";
import { 
  Plus, 
  BarChart3, 
  Users, 
  Calendar,
  Target,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Folder,
  FileText,
  Zap,
  Star,
  ArrowRight,
  Sparkles,
  Activity
} from "lucide-react";

interface DashboardContentProps {
  sidebarWidth: number;
  onNavigateToBoard?: () => void;
}

export function DashboardContent({ sidebarWidth, onNavigateToBoard }: DashboardContentProps) {
  const { 
    data, 
    projectsCount, 
    boardsCount, 
    teamCount, 
    tasksCount, 
    getRecentProjects, 
    hasAnyData 
  } = useAppData();
  
  const recentProjects = getRecentProjects();

  const handleCreateFirstProject = () => {
    // This will be handled by parent component (Dashboard) via onNewProject
    console.log('Create first project from dashboard');
  };

  const handleCreateFirstBoard = () => {
    if (onNavigateToBoard) {
      onNavigateToBoard();
    }
  };

  // Calculate some basic stats
  const completedTasks = Math.floor(tasksCount * 0.7); // Mock 70% completion
  const progressPercentage = tasksCount > 0 ? Math.round((completedTasks / tasksCount) * 100) : 0;

  // Empty State Component
  const EmptyStateCard = ({ 
    icon: Icon, 
    title, 
    description, 
    ctaText, 
    onCta,
    gradient 
  }: {
    icon: any;
    title: string;
    description: string;
    ctaText: string;
    onCta: () => void;
    gradient: string;
  }) => (
    <Card className="relative overflow-hidden group hover:shadow-soft-lg transition-all duration-300 border-border/50">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5`} />
      <CardContent className="p-8 text-center relative">
        <div 
          className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
          style={{ backgroundColor: `${gradient.split(' ')[1].replace('to-', '')}15` }}
        >
          <Icon className="w-8 h-8" style={{ color: gradient.split(' ')[1].replace('to-', '').replace('[', '').replace(']', '') }} />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          {description}
        </p>
        <Button 
          onClick={onCta}
          className="group-hover:scale-105 transition-transform duration-200"
          style={{ 
            background: `linear-gradient(135deg, ${gradient.split(' ')[0].replace('from-[', '').replace(']', '')}, ${gradient.split(' ')[1].replace('to-[', '').replace(']', '')})`,
            color: 'white'
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          {ctaText}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div 
      className="min-h-screen bg-background transition-all duration-300"
      style={{ marginLeft: `${sidebarWidth}px` }}
    >
      <div className="pt-20 pb-8">
        <div className="max-w-screen-2xl mx-auto px-6">
          {/* Header */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl font-bold mb-2">
                {hasAnyData() ? 'Dashboard' : 'Bem-vindo ao seu workspace!'} 👋
              </h1>
              <p className="text-muted-foreground text-lg">
                {hasAnyData() 
                  ? 'Acompanhe o progresso dos seus projetos e tarefas.'
                  : 'Comece criando seu primeiro projeto e organizando suas tarefas.'
                }
              </p>
            </motion.div>
          </div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <Card className={`text-center p-6 ${!hasAnyData() ? 'border-dashed border-2 border-border/50' : ''}`}>
              <div className="w-12 h-12 mx-auto bg-[var(--monday-blue)]/10 rounded-full flex items-center justify-center mb-3">
                <Folder className="w-6 h-6 text-[var(--monday-blue)]" />
              </div>
              <div className={`text-2xl font-bold ${!hasAnyData() ? 'text-muted-foreground' : ''}`}>
                {projectsCount}
              </div>
              <div className="text-sm text-muted-foreground">Projetos</div>
              {projectsCount > 0 && (
                <div className="text-xs text-[var(--monday-green)] mt-1">
                  +{projectsCount} criados
                </div>
              )}
            </Card>
            
            <Card className={`text-center p-6 ${!hasAnyData() ? 'border-dashed border-2 border-border/50' : ''}`}>
              <div className="w-12 h-12 mx-auto bg-[var(--monday-green)]/10 rounded-full flex items-center justify-center mb-3">
                <CheckCircle className="w-6 h-6 text-[var(--monday-green)]" />
              </div>
              <div className={`text-2xl font-bold ${!hasAnyData() ? 'text-muted-foreground' : ''}`}>
                {tasksCount}
              </div>
              <div className="text-sm text-muted-foreground">Tarefas</div>
              {tasksCount > 0 && (
                <div className="text-xs text-[var(--monday-green)] mt-1">
                  {completedTasks} concluídas
                </div>
              )}
            </Card>
            
            <Card className={`text-center p-6 ${!hasAnyData() ? 'border-dashed border-2 border-border/50' : ''}`}>
              <div className="w-12 h-12 mx-auto bg-[var(--monday-purple)]/10 rounded-full flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-[var(--monday-purple)]" />
              </div>
              <div className={`text-2xl font-bold ${!hasAnyData() ? 'text-muted-foreground' : ''}`}>
                {teamCount}
              </div>
              <div className="text-sm text-muted-foreground">Membros</div>
              {teamCount > 0 && (
                <div className="text-xs text-[var(--monday-purple)] mt-1">
                  {teamCount} ativos
                </div>
              )}
            </Card>
            
            <Card className={`text-center p-6 ${!hasAnyData() ? 'border-dashed border-2 border-border/50' : ''}`}>
              <div className="w-12 h-12 mx-auto bg-[var(--monday-orange)]/10 rounded-full flex items-center justify-center mb-3">
                <TrendingUp className="w-6 h-6 text-[var(--monday-orange)]" />
              </div>
              <div className={`text-2xl font-bold ${!hasAnyData() ? 'text-muted-foreground' : ''}`}>
                {progressPercentage}%
              </div>
              <div className="text-sm text-muted-foreground">Progresso</div>
              {tasksCount > 0 && (
                <div className="text-xs text-[var(--monday-orange)] mt-1">
                  {progressPercentage >= 70 ? 'Muito bom!' : 'Em progresso'}
                </div>
              )}
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              {/* Projects Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">
                    {recentProjects.length > 0 ? 'Projetos Recentes' : 'Meus Projetos'}
                  </h2>
                  {recentProjects.length > 0 && (
                    <Button variant="outline" size="sm" onClick={handleCreateFirstProject}>
                      <Plus className="w-4 h-4 mr-2" />
                      Novo Projeto
                    </Button>
                  )}
                </div>

                {recentProjects.length === 0 ? (
                  <EmptyStateCard
                    icon={Folder}
                    title="Nenhum projeto ainda"
                    description="Projetos ajudam você a organizar suas tarefas e colaborar com sua equipe. Crie seu primeiro projeto para começar."
                    ctaText="Criar Primeiro Projeto"
                    onCta={handleCreateFirstProject}
                    gradient="from-[var(--monday-blue)] to-[var(--monday-purple)]"
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recentProjects.map((project: any) => {
                      // Safely get the icon component
                      const IconComponent = project.icon || Folder;
                      
                      return (
                        <Card key={project.id} className="hover:shadow-soft transition-all duration-200 cursor-pointer">
                          <CardHeader className="pb-3">
                            <div className="flex items-center space-x-3">
                              <div 
                                className="w-10 h-10 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: `${project.color}15` }}
                              >
                                <IconComponent className="w-5 h-5" style={{ color: project.color }} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <CardTitle className="text-base truncate">{project.name}</CardTitle>
                                <Badge variant="secondary" className="mt-1">
                                  {project.status}
                                </Badge>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                              <span>{project.tasks} tarefas</span>
                              <span>{project.progress}% concluído</span>
                            </div>
                            <div className="mt-2">
                              <div className="w-full bg-accent rounded-full h-2">
                                <div 
                                  className="bg-[var(--monday-green)] h-2 rounded-full transition-all"
                                  style={{ width: `${project.progress}%` }}
                                />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-xl font-semibold mb-6">Ações Rápidas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-6 hover:shadow-soft transition-all duration-200 cursor-pointer group" onClick={handleCreateFirstBoard}>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[var(--monday-green)]/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FileText className="w-6 h-6 text-[var(--monday-green)]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">Criar Board</h3>
                        <p className="text-sm text-muted-foreground">
                          Organize tarefas em um board visual
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                  </Card>

                  <Card className="p-6 hover:shadow-soft transition-all duration-200 cursor-pointer group">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[var(--monday-purple)]/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Users className="w-6 h-6 text-[var(--monday-purple)]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">Convidar Equipe</h3>
                        <p className="text-sm text-muted-foreground">
                          Adicione membros ao workspace
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                  </Card>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="w-5 h-5" />
                      <span>Atividade Recente</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!hasAnyData() ? (
                      <div className="text-center py-8">
                        <div className="w-12 h-12 mx-auto bg-muted/50 rounded-full flex items-center justify-center mb-4">
                          <Activity className="w-6 h-6 text-muted-foreground/50" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                          Nenhuma atividade ainda
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Quando você começar a trabalhar, suas atividades aparecerão aqui
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {recentProjects.slice(0, 3).map((project: any) => (
                          <div key={project.id} className="flex items-start space-x-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white text-xs font-semibold">
                                EU
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm">
                                <span className="font-medium">Você</span>
                                <span className="text-muted-foreground"> criou o projeto </span>
                                <span className="font-medium">{project.name}</span>
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(project.createdAt).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                          </div>
                        ))}
                        
                        {recentProjects.length === 0 && (
                          <div className="text-center py-4 text-muted-foreground text-sm">
                            Atividades dos projetos aparecerão aqui
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Tips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Card className="bg-gradient-to-br from-[var(--monday-blue)]/5 via-[var(--monday-purple)]/5 to-[var(--monday-green)]/5 border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-[var(--monday-yellow)]" />
                      <span>
                        {hasAnyData() ? 'Próximos Passos' : 'Dicas para Começar'}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {!hasAnyData() ? (
                      <>
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[var(--monday-green)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            1
                          </div>
                          <div>
                            <p className="text-sm font-medium">Crie seu primeiro projeto</p>
                            <p className="text-xs text-muted-foreground">Organize suas tarefas em projetos temáticos</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[var(--monday-blue)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            2
                          </div>
                          <div>
                            <p className="text-sm font-medium">Convide sua equipe</p>
                            <p className="text-xs text-muted-foreground">Colabore em tempo real com colegas</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[var(--monday-purple)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            3
                          </div>
                          <div>
                            <p className="text-sm font-medium">Personalize seu workflow</p>
                            <p className="text-xs text-muted-foreground">Configure colunas e automações</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[var(--monday-orange)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            •
                          </div>
                          <div>
                            <p className="text-sm font-medium">Explore visualizações</p>
                            <p className="text-xs text-muted-foreground">Teste kanban, gantt e calendário</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[var(--monday-green)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            •
                          </div>
                          <div>
                            <p className="text-sm font-medium">Configure notificações</p>
                            <p className="text-xs text-muted-foreground">Mantenha-se atualizado com mudanças</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-[var(--monday-blue)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            •
                          </div>
                          <div>
                            <p className="text-sm font-medium">Use templates</p>
                            <p className="text-xs text-muted-foreground">Acelere a criação de novos projetos</p>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}