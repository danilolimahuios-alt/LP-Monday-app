"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap,
  Bell,
  RefreshCw,
  Globe,
  CheckCircle,
  ArrowRight,
  Play,
  Settings,
  Clock,
  Users,
  MessageSquare,
  Mail,
  Calendar,
  FileText,
  Shield,
  GitBranch,
  Workflow,
  Timer,
  Target,
  Layers,
  Bot,
  Sparkles,
  MousePointer,
  ChevronRight,
  Plus,
  Send,
  Check,
  AlertTriangle,
  TrendingUp
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface AutomationExample {
  id: string;
  trigger: string;
  action: string;
  description: string;
  icon: React.ElementType;
  color: string;
  category: string;
  timesSaved: string;
}

interface AutomationType {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  features: string[];
  examples: string[];
  mockupImage?: string;
}

const automationExamples: AutomationExample[] = [
  {
    id: 'task-complete-notify',
    trigger: 'Quando tarefa for concluída',
    action: 'Enviar notificação para equipe',
    description: 'Mantenha todos informados sobre conclusões importantes automaticamente.',
    icon: CheckCircle,
    color: 'var(--monday-green)',
    category: 'Notificação',
    timesSaved: '2h/semana'
  },
  {
    id: 'deadline-approaching',
    trigger: 'Quando prazo estiver próximo',
    action: 'Alertar responsável via email',
    description: 'Nunca perca um deadline com lembretes automáticos inteligentes.',
    icon: Clock,
    color: 'var(--monday-orange)',
    category: 'Prazo',
    timesSaved: '5h/semana'
  },
  {
    id: 'status-change-move',
    trigger: 'Quando status mudar para "Aprovado"',
    action: 'Mover para board de produção',
    description: 'Fluxos de aprovação que movem itens automaticamente entre etapas.',
    icon: RefreshCw,
    color: 'var(--monday-blue)',
    category: 'Status',
    timesSaved: '3h/semana'
  },
  {
    id: 'client-request-create',
    trigger: 'Quando receber email do cliente',
    action: 'Criar tarefa automaticamente',
    description: 'Transforme solicitações de email em tarefas organizadas.',
    icon: Mail,
    color: 'var(--monday-purple)',
    category: 'Integração',
    timesSaved: '4h/semana'
  },
  {
    id: 'project-start-assign',
    trigger: 'Quando projeto for iniciado',
    action: 'Designar equipe e criar tarefas',
    description: 'Setup automático de projetos com templates pré-definidos.',
    icon: Users,
    color: 'var(--monday-yellow)',
    category: 'Projeto',
    timesSaved: '6h/semana'
  },
  {
    id: 'budget-exceeded-alert',
    trigger: 'Quando orçamento exceder 80%',
    action: 'Notificar gerente de projeto',
    description: 'Controle financeiro com alertas automáticos de orçamento.',
    icon: AlertTriangle,
    color: 'var(--monday-pink)',
    category: 'Orçamento',
    timesSaved: '1h/semana'
  }
];

const automationTypes: AutomationType[] = [
  {
    id: 'notifications',
    title: 'Automações de Notificação',
    description: 'Mantenha equipes informadas com notificações inteligentes baseadas em eventos específicos.',
    icon: Bell,
    color: 'var(--monday-green)',
    features: [
      'Notificações push em tempo real',
      'Emails personalizados automáticos', 
      'Integração com Slack/Teams',
      'Filtros inteligentes anti-spam'
    ],
    examples: [
      'Avisar quando tarefa for atribuída',
      'Notificar sobre mudanças de prazo',
      'Alertar sobre comentários importantes',
      'Informar conclusão de milestones'
    ],
    mockupImage: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop'
  },
  {
    id: 'status',
    title: 'Automações de Status',
    description: 'Mova tarefas e projetos automaticamente conforme regras de negócio pré-definidas.',
    icon: RefreshCw,
    color: 'var(--monday-blue)',
    features: [
      'Mudanças de status automáticas',
      'Workflows de aprovação',
      'Regras condicionais avançadas',
      'Histórico completo de mudanças'
    ],
    examples: [
      'Mover para "Em Revisão" quando concluído',
      'Arquivar tarefas antigas automaticamente', 
      'Reabrir itens com problemas',
      'Escalar para supervisor se atrasado'
    ],
    mockupImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop'
  },
  {
    id: 'integrations',
    title: 'Automações de Integração',
    description: 'Conecte ferramentas externas e sincronize dados automaticamente entre plataformas.',
    icon: Globe,
    color: 'var(--monday-purple)',
    features: [
      'Sincronização bidirecional',
      'Mapeamento de dados inteligente',
      'Webhooks em tempo real',
      'Logs detalhados de sincronização'
    ],
    examples: [
      'Criar tarefas a partir de emails',
      'Sincronizar com calendário Google',
      'Atualizar CRM automaticamente',
      'Integrar com ferramentas de design'
    ],
    mockupImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
  },
  {
    id: 'approvals',
    title: 'Automações de Aprovação',
    description: 'Fluxos de aprovação inteligentes que aceleram processos e garantem qualidade.',
    icon: Shield,
    color: 'var(--monday-orange)',
    features: [
      'Fluxos de aprovação multi-nível',
      'Aprovações paralelas ou sequenciais',
      'Lembretes automáticos',
      'Escalação por prazo'
    ],
    examples: [
      'Aprovação de orçamentos em cascata',
      'Review de entregáveis por etapas',
      'Validação de documentos',
      'Aprovação de publicações'
    ],
    mockupImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop'
  }
];

interface AutomationsPageProps {
  onGetStarted: () => void;
}

export function AutomationsPage({ onGetStarted }: AutomationsPageProps) {
  const [currentExample, setCurrentExample] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play animation for examples
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentExample((prev) => (prev + 1) % automationExamples.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Get current example data
  const currentExampleData = automationExamples[currentExample];
  const CurrentIcon = currentExampleData.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              <span>Automações</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Automatize seu fluxo de trabalho
              <br />
              <span className="text-gradient-primary">sem código</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Elimine tarefas repetitivas e economize horas preciosas com automações 
              inteligentes que funcionam 24/7 para sua equipe.
            </p>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-16"
          >
            {[
              { icon: Bot, label: 'Automações ativas', value: '10M+', color: 'var(--monday-green)' },
              { icon: Timer, label: 'Horas economizadas', value: '2M+', color: 'var(--monday-blue)' },
              { icon: Target, label: 'Eficiência média', value: '+87%', color: 'var(--monday-purple)' },
              { icon: Sparkles, label: 'Setup médio', value: '30s', color: 'var(--monday-orange)' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-[20px] shadow-soft flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Hero Animation - Interactive Automation Flow */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            <Card className="bg-white shadow-soft-lg border border-border overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Automação em Ação</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center space-x-2"
                  >
                    {isPlaying ? (
                      <>
                        <Timer className="w-4 h-4" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Play</span>
                      </>
                    )}
                  </Button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentExample}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
                  >
                    {/* Trigger */}
                    <div className="text-center">
                      <div 
                        className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${currentExampleData.color}15` }}
                      >
                        <CurrentIcon 
                          className="w-10 h-10" 
                          style={{ color: currentExampleData.color }} 
                        />
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">QUANDO</div>
                      <div className="font-semibold text-foreground">
                        {currentExampleData.trigger}
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center">
                      <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex items-center space-x-2"
                      >
                        <ChevronRight className="w-6 h-6 text-[var(--monday-blue)]" />
                        <div className="w-8 h-0.5 bg-[var(--monday-blue)] rounded-full" />
                        <ChevronRight className="w-6 h-6 text-[var(--monday-blue)]" />
                      </motion.div>
                    </div>

                    {/* Action */}
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 bg-[var(--monday-blue)]/10 rounded-full flex items-center justify-center">
                        <Zap className="w-10 h-10 text-[var(--monday-blue)]" />
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">ENTÃO</div>
                      <div className="font-semibold text-foreground">
                        {currentExampleData.action}
                      </div>
                      <Badge 
                        className="mt-2 text-xs"
                        style={{ 
                          backgroundColor: `${currentExampleData.color}20`,
                          color: currentExampleData.color 
                        }}
                      >
                        Economia: {currentExampleData.timesSaved}
                      </Badge>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Example Description */}
                <motion.div
                  key={`desc-${currentExample}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mt-8 text-center"
                >
                  <p className="text-muted-foreground leading-relaxed">
                    {currentExampleData.description}
                  </p>
                </motion.div>

                {/* Navigation Dots */}
                <div className="flex items-center justify-center space-x-2 mt-8">
                  {automationExamples.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentExample(index);
                        setIsPlaying(false);
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${
                        index === currentExample 
                          ? 'bg-[var(--monday-blue)] scale-125' 
                          : 'bg-border hover:bg-[var(--monday-blue)]/30'
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Practical Examples */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Exemplos <span className="text-gradient-primary">práticos</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Veja como diferentes equipes usam automações para economizar tempo e reduzir erros
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {automationExamples.map((example, index) => {
              const ExampleIcon = example.icon;
              return (
                <motion.div
                  key={example.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div 
                          className="w-12 h-12 rounded-[16px] flex items-center justify-center mr-4"
                          style={{ backgroundColor: `${example.color}15` }}
                        >
                          <ExampleIcon className="w-6 h-6" style={{ color: example.color }} />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {example.category}
                        </Badge>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider">Quando</span>
                          <p className="font-medium text-foreground">{example.trigger}</p>
                        </div>
                        <div className="flex items-center space-x-2 py-2">
                          <ArrowRight className="w-4 h-4 text-[var(--monday-blue)]" />
                          <div className="w-full h-0.5 bg-[var(--monday-blue)]/20 rounded-full" />
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider">Então</span>
                          <p className="font-medium text-foreground">{example.action}</p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {example.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <Badge 
                          className="text-xs"
                          style={{ 
                            backgroundColor: `${example.color}20`,
                            color: example.color 
                          }}
                        >
                          <Clock className="w-3 h-3 mr-1" />
                          {example.timesSaved}
                        </Badge>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        >
                          <Settings className="w-4 h-4 mr-2" />
                          Configurar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Automation Types */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Tipos de <span className="text-gradient-primary">automação</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Quatro categorias principais que cobrem todos os aspectos do seu fluxo de trabalho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {automationTypes.map((type, index) => {
              const TypeIcon = type.icon;
              return (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 overflow-hidden">
                    {/* Mockup Header */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={type.mockupImage}
                        alt={type.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div 
                        className="absolute top-4 left-4 w-12 h-12 rounded-[16px] flex items-center justify-center backdrop-blur-sm"
                        style={{ backgroundColor: `${type.color}20` }}
                      >
                        <TypeIcon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    <CardContent className="p-8">
                      <h3 className="text-xl font-bold text-foreground mb-3">{type.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {type.description}
                      </p>

                      {/* Features */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-foreground mb-3">Recursos inclusos:</h4>
                        <div className="space-y-2">
                          {type.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-3">
                              <CheckCircle className="w-4 h-4 text-[var(--monday-green)] flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Examples */}
                      <div className="mb-8">
                        <h4 className="text-sm font-semibold text-foreground mb-3">Exemplos de uso:</h4>
                        <div className="space-y-2">
                          {type.examples.slice(0, 2).map((example, exampleIndex) => (
                            <div key={exampleIndex} className="flex items-center space-x-3">
                              <div 
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: type.color }}
                              />
                              <span className="text-sm text-muted-foreground">{example}</span>
                            </div>
                          ))}
                          <button className="text-sm text-[var(--monday-blue)] hover:underline flex items-center space-x-1">
                            <span>Ver mais exemplos</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* CTA */}
                      <Button 
                        className="w-full rounded-[16px] group-hover:scale-[1.02] transition-all duration-200"
                        style={{ 
                          backgroundColor: type.color,
                          borderColor: type.color
                        }}
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Configurar automação
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Por que <span className="text-gradient-primary">automatizar?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Os benefícios comprovados das automações para equipes de alta performance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: TrendingUp,
                title: '87% mais eficiência',
                description: 'Equipes que usam automações são significativamente mais produtivas',
                color: 'var(--monday-green)'
              },
              {
                icon: Timer,
                title: '15h economizadas/semana',
                description: 'Tempo médio poupado por equipe com automações ativas',
                color: 'var(--monday-blue)'
              },
              {
                icon: Target,
                title: '94% menos erros',
                description: 'Redução drástica de erros humanos em processos repetitivos',
                color: 'var(--monday-purple)'
              },
              {
                icon: Users,
                title: '100% satisfação',
                description: 'Equipes relatam maior satisfação com foco em trabalho estratégico',
                color: 'var(--monday-orange)'
              }
            ].map((benefit, index) => {
              const BenefitIcon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div 
                    className="w-20 h-20 mx-auto mb-6 rounded-[20px] flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                    style={{ backgroundColor: `${benefit.color}15` }}
                  >
                    <BenefitIcon className="w-10 h-10" style={{ color: benefit.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-[var(--monday-purple)]/10 via-[var(--monday-blue)]/10 to-[var(--monday-green)]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-card border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-purple)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                    <Zap className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Pronto para
                    <br />
                    <span className="text-gradient-primary">automatizar tudo?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Configure sua primeira automação em menos de 30 segundos. 
                    Sem código, sem complicação.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <Button 
                      size="lg"
                      onClick={onGetStarted}
                      className="bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Comece a automatizar
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  {/* Feature Highlights */}
                  <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <MousePointer className="w-4 h-4 text-[var(--monday-green)]" />
                      <span>Sem código</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Timer className="w-4 h-4 text-[var(--monday-blue)]" />
                      <span>Setup 30s</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>IA integrada</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}