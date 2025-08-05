"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Target,
  Clock,
  Users,
  CheckCircle,
  Activity,
  Plus,
  Sparkles,
  ArrowRight,
  Calendar,
  PieChart,
  LineChart
} from "lucide-react";

interface AnalyticsPageProps {
  sidebarWidth: number;
}

export function AnalyticsPage({ sidebarWidth }: AnalyticsPageProps) {
  const [hasData, setHasData] = useState(false); // Start empty
  const [projects, setProjects] = useState<any[]>([]); // Start empty

  const handleCreateFirstProject = () => {
    // This would create the first project and populate analytics
    setHasData(true);
    console.log('Create first project for analytics');
  };

  const handleStartTracking = () => {
    // This would start activity tracking
    console.log('Start tracking analytics');
  };

  // Empty State Component
  const EmptyAnalyticsState = () => (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] rounded-[24px] flex items-center justify-center shadow-soft">
          <BarChart3 className="w-12 h-12 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Nenhum dado para analisar</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Para começar a ver analytics e métricas, você precisa criar projetos e adicionar tarefas. 
          Suas estatísticas aparecerão aqui automaticamente.
        </p>
        
        <div className="space-y-4">
          <Button 
            onClick={handleCreateFirstProject}
            className="w-full bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Criar Primeiro Projeto
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleStartTracking}
            className="w-full"
          >
            <Activity className="w-4 h-4 mr-2" />
            Aprender sobre Analytics
          </Button>
        </div>
        
        <div className="mt-8 p-4 bg-accent/30 rounded-lg border border-border/50">
          <h4 className="font-medium mb-2 flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 text-[var(--monday-yellow)]" />
            <span>O que você verá aqui:</span>
          </h4>
          <ul className="text-sm text-muted-foreground space-y-1 text-left">
            <li>• Progresso dos projetos</li>
            <li>• Produtividade da equipe</li>
            <li>• Tempo por tarefa</li>
            <li>• Relatórios customizados</li>
          </ul>
        </div>
      </motion.div>
    </div>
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
              <h1 className="text-3xl font-bold mb-2">Analytics & Relatórios</h1>
              <p className="text-muted-foreground">
                {hasData 
                  ? "Acompanhe o progresso e performance da sua equipe"
                  : "Visualize métricas e insights dos seus projetos"
                }
              </p>
            </motion.div>
          </div>

          {!hasData ? (
            <EmptyAnalyticsState />
          ) : (
            <>
              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +2 este mês
                      </span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tarefas Concluídas</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">148</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +12% esta semana
                      </span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Membros Ativos</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">8</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-blue-600 flex items-center">
                        <Activity className="w-3 h-3 mr-1" />
                        100% online hoje
                      </span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2.4h</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-orange-600 flex items-center">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        -0.3h vs. semana passada
                      </span>
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <LineChart className="w-5 h-5" />
                        <span>Progresso dos Projetos</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center text-muted-foreground">
                        [Gráfico de Progresso]
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <PieChart className="w-5 h-5" />
                        <span>Distribuição de Tarefas</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center text-muted-foreground">
                        [Gráfico de Pizza]
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}