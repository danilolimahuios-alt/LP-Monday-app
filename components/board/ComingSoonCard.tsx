"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  Calendar,
  BarChart3,
  Columns,
  FileBarChart,
  Mail,
  Star,
  Sparkles,
  Zap,
  CheckCircle
} from "lucide-react";

interface ComingSoonCardProps {
  viewType: 'kanban' | 'gantt' | 'calendar' | 'charts';
  sidebarWidth: number;
}

export function ComingSoonCard({ viewType, sidebarWidth }: ComingSoonCardProps) {
  const [showInterestModal, setShowInterestModal] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const viewConfig = {
    kanban: {
      icon: Columns,
      title: 'Visualização Kanban',
      description: 'Organize suas tarefas em quadros visuais com arrastar e soltar',
      features: ['Cartões visuais', 'Drag & Drop', 'Colunas personalizadas', 'Limites WIP'],
      gradient: 'from-[var(--monday-blue)] to-[var(--monday-purple)]',
      mockup: '🗂️'
    },
    gantt: {
      icon: BarChart3,
      title: 'Gráfico de Gantt',
      description: 'Visualize cronogramas e dependências entre tarefas',
      features: ['Timeline visual', 'Dependências', 'Marcos do projeto', 'Caminho crítico'],
      gradient: 'from-[var(--monday-green)] to-[var(--monday-blue)]',
      mockup: '📊'
    },
    calendar: {
      icon: Calendar,
      title: 'Visualização Calendário',
      description: 'Veja suas tarefas e deadlines em formato de calendário',
      features: ['Vista mensal', 'Deadlines visuais', 'Eventos da equipe', 'Sincronização'],
      gradient: 'from-[var(--monday-orange)] to-[var(--monday-yellow)]',
      mockup: '📅'
    },
    charts: {
      icon: FileBarChart,
      title: 'Gráficos & Analytics',
      description: 'Analise o progresso com gráficos interativos e métricas',
      features: ['Burndown charts', 'Velocity tracking', 'Time tracking', 'Relatórios customizados'],
      gradient: 'from-[var(--monday-purple)] to-[var(--monday-pink)]',
      mockup: '📈'
    }
  };

  const config = viewConfig[viewType];
  const IconComponent = config.icon;

  const handleSubmitInterest = () => {
    if (!email.trim()) {
      toast.error('Por favor, insira seu email');
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      toast.success('Obrigado! Você será avisado quando a visualização estiver disponível.');
      
      setTimeout(() => {
        setShowInterestModal(false);
        setIsSubmitted(false);
        setEmail('');
      }, 2000);
    }, 1000);
  };

  return (
    <>
      <div 
        className="pt-36 pb-8 min-h-screen bg-background"
        style={{ marginLeft: `${sidebarWidth}px` }}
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
                    <div 
                      className="w-24 h-24 mx-auto rounded-[24px] flex items-center justify-center bg-gradient-to-br shadow-soft"
                      style={{ 
                        background: `linear-gradient(135deg, ${config.gradient.split(' ')[0].replace('from-', '')}, ${config.gradient.split(' ')[2].replace('to-', '')})`
                      }}
                    >
                      <IconComponent className="w-12 h-12 text-white" />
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
                      {config.title}
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-md mx-auto">
                      {config.description}
                    </p>
                  </div>
                </motion.div>

                {/* Features Preview */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold text-foreground">
                    Recursos que estão chegando:
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {config.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                        className="flex items-center space-x-2 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                        <span className="text-muted-foreground">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Mockup Preview */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-accent/30 rounded-[16px] p-8 border border-border/50"
                >
                  <div className="text-6xl mb-4">{config.mockup}</div>
                  <p className="text-sm text-muted-foreground">
                    Preview da interface que está sendo desenvolvida
                  </p>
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
                      <span>Esta visualização estará disponível em breve!</span>
                    </h3>
                    <p className="text-muted-foreground">
                      Quer ser avisado quando lançarmos? Deixe seu email e seja o primeiro a testar.
                    </p>
                  </div>

                  <div className="flex space-x-3 max-w-md mx-auto">
                    <Button
                      onClick={() => setShowInterestModal(true)}
                      className="bg-gradient-to-r text-white font-semibold h-12 px-8 shadow-soft"
                      style={{ 
                        background: `linear-gradient(135deg, ${config.gradient.split(' ')[0].replace('from-', '')}, ${config.gradient.split(' ')[2].replace('to-', '')})`
                      }}
                      style={{ borderRadius: '12px' }}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Quero ser avisado!
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="h-12 px-6"
                      style={{ borderRadius: '12px' }}
                      onClick={() => toast.info('Em breve você poderá testar uma demo!')}
                    >
                      <Star className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </motion.div>

                {/* Progress Indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="flex items-center justify-center space-x-2 text-sm text-muted-foreground"
                >
                  <Zap className="w-4 h-4 text-[var(--monday-yellow)]" />
                  <span>Desenvolvimento em andamento • Lançamento previsto para Q1 2025</span>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Interest Modal */}
      <Dialog open={showInterestModal} onOpenChange={setShowInterestModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              {isSubmitted ? (
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[var(--monday-green)]" />
                  <span>Cadastro realizado!</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <IconComponent className="w-5 h-5" style={{ color: config.gradient.split(' ')[0].replace('from-[', '').replace(']', '') }} />
                  <span>Avise-me sobre {config.title}</span>
                </div>
              )}
            </DialogTitle>
            <DialogDescription className="text-center">
              {isSubmitted 
                ? "Você receberá um email assim que a nova visualização estiver disponível."
                : `Deixe seu email e seja o primeiro a saber quando a visualização ${config.title.toLowerCase()} estiver disponível!`
              }
            </DialogDescription>
          </DialogHeader>
          
          {!isSubmitted ? (
            <div className="space-y-6 pt-4">
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="seu.email@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmitInterest()}
                  className="h-12"
                />
                
                <div className="flex space-x-3">
                  <Button
                    onClick={handleSubmitInterest}
                    className="flex-1 h-10"
                    style={{ 
                      background: `linear-gradient(135deg, ${config.gradient.split(' ')[0].replace('from-[', '').replace(']', '')}, ${config.gradient.split(' ')[2].replace('to-[', '').replace(']', '')})`,
                      color: 'white'
                    }}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Cadastrar interesse
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowInterestModal(false)}
                    className="px-6 h-10"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4 py-6">
              <div className="w-16 h-16 mx-auto bg-[var(--monday-green)]/10 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-[var(--monday-green)]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Obrigado pelo interesse!</h3>
                <p className="text-sm text-muted-foreground">
                  Você receberá um email assim que a visualização {config.title.toLowerCase()} estiver disponível.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}